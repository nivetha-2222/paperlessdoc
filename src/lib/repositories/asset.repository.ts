import { FileSystemStorage } from '../storage/filesystem';
import { Asset } from '../../types/asset';

export type AssetRecord = Asset & { id: string };

class AssetRepository extends FileSystemStorage<AssetRecord> {
  constructor() {
    super('assets'); // Note: The PRD suggested subfolders for asset files (logos, etc.), but the metadata can just be in `data/assets/[id].json`.
  }
}

export const assetRepository = new AssetRepository();
