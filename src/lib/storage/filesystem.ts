import fs from 'fs/promises';
import path from 'path';
import { getPostgresPool, isPostgresEnabled } from './postgres';

// Define the root data directory (configurable via DATA_DIR for persistent volume mounts)
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');

export class FileSystemStorage<T extends { id: string }> {
  private collectionName: string;
  private collectionDir: string;

  constructor(collectionName: string) {
    this.collectionName = collectionName;
    this.collectionDir = path.join(DATA_DIR, collectionName);
  }

  private async ensureDir() {
    try {
      await fs.access(this.collectionDir);
    } catch {
      await fs.mkdir(this.collectionDir, { recursive: true });
    }
  }

  private getFilePath(id: string) {
    return path.join(this.collectionDir, `${id}.json`);
  }

  async getAll(): Promise<T[]> {
    if (isPostgresEnabled()) {
      const pool = await getPostgresPool();
      const result = await pool.query<{ data: T }>(
        'SELECT data FROM documents WHERE collection = $1 ORDER BY updated_at DESC',
        [this.collectionName]
      );
      return result.rows.map((row) => row.data);
    }

    await this.ensureDir();
    const files = await fs.readdir(this.collectionDir);
    const jsonFiles = files.filter((f) => f.endsWith('.json'));

    const items: T[] = [];
    for (const file of jsonFiles) {
      const data = await fs.readFile(path.join(this.collectionDir, file), 'utf-8');
      items.push(JSON.parse(data));
    }

    return items;
  }

  async getById(id: string): Promise<T | null> {
    if (isPostgresEnabled()) {
      const pool = await getPostgresPool();
      const result = await pool.query<{ data: T }>(
        'SELECT data FROM documents WHERE collection = $1 AND id = $2',
        [this.collectionName, id]
      );
      return result.rows[0]?.data ?? null;
    }

    await this.ensureDir();
    try {
      const data = await fs.readFile(this.getFilePath(id), 'utf-8');
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  async save(item: T): Promise<T> {
    if (isPostgresEnabled()) {
      const pool = await getPostgresPool();
      await pool.query(
        `
          INSERT INTO documents (collection, id, data, updated_at)
          VALUES ($1, $2, $3::jsonb, NOW())
          ON CONFLICT (collection, id)
          DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
        `,
        [this.collectionName, item.id, JSON.stringify(item)]
      );
      return item;
    }

    await this.ensureDir();
    await fs.writeFile(this.getFilePath(item.id), JSON.stringify(item, null, 2), 'utf-8');
    return item;
  }

  async delete(id: string): Promise<boolean> {
    if (isPostgresEnabled()) {
      const pool = await getPostgresPool();
      const result = await pool.query(
        'DELETE FROM documents WHERE collection = $1 AND id = $2',
        [this.collectionName, id]
      );
      return (result.rowCount ?? 0) > 0;
    }

    await this.ensureDir();
    try {
      await fs.unlink(this.getFilePath(id));
      return true;
    } catch {
      return false;
    }
  }
}
