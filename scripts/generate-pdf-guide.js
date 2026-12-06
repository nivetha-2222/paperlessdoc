/* eslint-disable @typescript-eslint/no-require-imports, @typescript-eslint/no-unused-vars */
const React = require('react');
const { Document, Page, Text, View, StyleSheet, renderToFile } = require('@react-pdf/renderer');
const path = require('path');

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 48,
    paddingHorizontal: 40,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    color: '#1e293b',
    lineHeight: 1.45,
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: '#2563eb',
    paddingBottom: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: 'Helvetica',
    color: '#475569',
    marginBottom: 6,
  },
  metaBadge: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#eff6ff',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  badgeText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#1d4ed8',
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    marginTop: 14,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  subSectionTitle: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#1e40af',
    marginTop: 10,
    marginBottom: 4,
  },
  paragraph: {
    marginBottom: 6,
    textAlign: 'justify',
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
  },
  codeBlock: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 4,
    padding: 8,
    marginVertical: 6,
    fontFamily: 'Courier',
    fontSize: 8,
    lineHeight: 1.35,
    color: '#0f172a',
  },
  callout: {
    backgroundColor: '#f0fdf4',
    borderLeftWidth: 3,
    borderLeftColor: '#16a34a',
    padding: 8,
    marginVertical: 6,
    borderRadius: 2,
  },
  calloutWarn: {
    backgroundColor: '#fffbeb',
    borderLeftWidth: 3,
    borderLeftColor: '#d97706',
    padding: 8,
    marginVertical: 6,
    borderRadius: 2,
  },
  calloutText: {
    fontSize: 8.5,
    color: '#14532d',
    lineHeight: 1.35,
  },
  calloutWarnText: {
    fontSize: 8.5,
    color: '#78350f',
    lineHeight: 1.35,
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginVertical: 8,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
  },
  tableColHeader: {
    padding: 6,
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.5,
    color: '#334155',
  },
  tableCol: {
    padding: 6,
    fontSize: 8.5,
    color: '#1e293b',
  },
  col1: { width: '22%' },
  col2: { width: '30%' },
  col3: { width: '48%' },
  qaBox: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  question: {
    fontSize: 9.5,
    fontFamily: 'Helvetica-Bold',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  answer: {
    fontSize: 8.8,
    color: '#334155',
    lineHeight: 1.4,
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 8,
    color: '#94a3b8',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 6,
  }
});

function HeaderBlock() {
  return React.createElement(View, { style: styles.header },
    React.createElement(Text, { style: styles.title }, 'Paperlessdoc: Technical Documentation & Interview Guide'),
    React.createElement(Text, { style: styles.subtitle }, 'System Architecture, Code Review, and AI/GenAI Engineering Playbook'),
    React.createElement(View, { style: styles.metaBadge },
      React.createElement(View, { style: styles.badge }, React.createElement(Text, { style: styles.badgeText }, 'Tech Stack: Next.js 16 • React 19 • TypeScript')),
      React.createElement(View, { style: styles.badge }, React.createElement(Text, { style: styles.badgeText }, 'Architecture: Full-Stack App Router • Local-First')),
      React.createElement(View, { style: styles.badge }, React.createElement(Text, { style: styles.badgeText }, 'Target Roles: Full-Stack • AI / GenAI Engineer'))
    )
  );
}

function FooterBlock({ pageNum, totalPages }) {
  return React.createElement(View, { style: styles.footer, fixed: true },
    React.createElement(Text, null, 'Paperlessdoc Technical Reference & AI Interview Guide'),
    React.createElement(Text, { render: ({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}` })
  );
}

function Page1() {
  return React.createElement(Page, { size: 'A4', style: styles.page },
    React.createElement(HeaderBlock),
    React.createElement(Text, { style: styles.sectionTitle }, '1. Core Technologies & Architectural Breakdown'),
    React.createElement(Text, { style: styles.paragraph },
      'Paperlessdoc is engineered as a modern, local-first document generation and invoicing suite. It strictly avoids external SaaS lock-in and cloud database hosting dependencies, making it zero-cost to maintain while upholding uncompromising data privacy.'
    ),
    React.createElement(View, { style: styles.table },
      React.createElement(View, { style: styles.tableHeaderRow },
        React.createElement(View, { style: [styles.col1, styles.tableColHeader] }, React.createElement(Text, null, 'Layer / Mode')),
        React.createElement(View, { style: [styles.col2, styles.tableColHeader] }, React.createElement(Text, null, 'Technologies')),
        React.createElement(View, { style: [styles.col3, styles.tableColHeader] }, React.createElement(Text, null, 'Role & Engineering Implementation'))
      ),
      React.createElement(View, { style: styles.tableRow },
        React.createElement(View, { style: [styles.col1, styles.tableCol] }, React.createElement(Text, { style: styles.bold }, 'Architecture Mode')),
        React.createElement(View, { style: [styles.col2, styles.tableCol] }, React.createElement(Text, null, 'Full-Stack Monolith, Hybrid SSR/CSR, Local-First')),
        React.createElement(View, { style: [styles.col3, styles.tableCol] }, React.createElement(Text, null, 'Single unified codebase combining Server Components, Server Actions, Client Components, and streaming Route Handlers.'))
      ),
      React.createElement(View, { style: styles.tableRow },
        React.createElement(View, { style: [styles.col1, styles.tableCol] }, React.createElement(Text, { style: styles.bold }, 'Frontend')),
        React.createElement(View, { style: [styles.col2, styles.tableCol] }, React.createElement(Text, null, 'React 19, Next.js 16 App Router, Tailwind CSS v4, Lucide/Reicon')),
        React.createElement(View, { style: [styles.col3, styles.tableCol] }, React.createElement(Text, null, 'Interactive forms with React Hook Form, Zod schema resolvers, dynamic line items, and split-screen live PDF iframe preview.'))
      ),
      React.createElement(View, { style: styles.tableRow },
        React.createElement(View, { style: [styles.col1, styles.tableCol] }, React.createElement(Text, { style: styles.bold }, 'Image Processing')),
        React.createElement(View, { style: [styles.col2, styles.tableCol] }, React.createElement(Text, null, 'HTML5 Canvas 2D Context API')),
        React.createElement(View, { style: [styles.col3, styles.tableCol] }, React.createElement(Text, null, 'Client-side pixel thresholding for background removal; circular arc trigonometry for programmatic rubber stamp synthesis.'))
      ),
      React.createElement(View, { style: styles.tableRow },
        React.createElement(View, { style: [styles.col1, styles.tableCol] }, React.createElement(Text, { style: styles.bold }, 'Backend & APIs')),
        React.createElement(View, { style: [styles.col2, styles.tableCol] }, React.createElement(Text, null, 'Next.js Route Handlers, React Server Actions, Node.js fs')),
        React.createElement(View, { style: [styles.col3, styles.tableCol] }, React.createElement(Text, null, 'Server Actions handle type-safe CRUD; POST /api/pdf streams binary PDFs using @react-pdf/renderer renderToStream.'))
      ),
      React.createElement(View, { style: styles.tableRow },
        React.createElement(View, { style: [styles.col1, styles.tableCol] }, React.createElement(Text, { style: styles.bold }, 'Database & Storage')),
        React.createElement(View, { style: [styles.col2, styles.tableCol] }, React.createElement(Text, null, 'Flat-file JSON Storage via FileSystemStorage<T>')),
        React.createElement(View, { style: [styles.col3, styles.tableCol] }, React.createElement(Text, null, 'Zero external DB setup. Data persists in ./data/{collection}/{id}.json. Backups require only standard file copying.'))
      )
    ),
    React.createElement(Text, { style: styles.sectionTitle }, '2. Codebase Review: Key Modules & Design Patterns'),
    React.createElement(Text, { style: styles.subSectionTitle }, 'A. PDF Rendering Pipeline (/api/pdf & @react-pdf/renderer)'),
    React.createElement(Text, { style: styles.paragraph },
      'The PDF service in src/app/api/pdf/route.ts receives an invoice payload, resolves relational records (Company profile, Customer address, Signature and Seal assets), and executes renderToStream using the YourDreamInvoice template. The output is streamed in chunks into a Buffer and piped as application/pdf with appropriate Content-Disposition headers for inline viewing or download.'
    ),
    React.createElement(Text, { style: styles.subSectionTitle }, 'B. Heuristic Image Processing: Smart Signature Uploader'),
    React.createElement(Text, { style: styles.paragraph },
      'Instead of calling heavy cloud APIs, SmartSignatureUploader.tsx extracts handwritten ink from paper photos using a client-side luminance thresholding pass. For every pixel (R, G, B, A), brightness = (R + G + B)/3. If brightness > threshold, alpha is set to 0 (transparent); otherwise, RGB values are darkened to produce crisp vector-like ink strokes.'
    ),
    React.createElement(FooterBlock)
  );
}

function Page2() {
  return React.createElement(Page, { size: 'A4', style: styles.page },
    React.createElement(Text, { style: styles.sectionTitle }, '2. Codebase Review (Continued)'),
    React.createElement(Text, { style: styles.subSectionTitle }, 'C. Procedural Vector Geometry: Round Seal Generator'),
    React.createElement(Text, { style: styles.paragraph },
      'In RoundSealGenerator.tsx, authentic circular rubber stamps are rendered entirely via mathematical transformations on HTML5 Canvas. The algorithm calculates arc distribution angles for company and location text, applies ctx.rotate(startAngle + i * angleStep) with radial translation ctx.translate(0, -textRadius), and draws concentric circles and separator stars in classic rubber-stamp blue (#2563eb).'
    ),
    React.createElement(Text, { style: styles.subSectionTitle }, 'D. Indian Localization & Business Compliance'),
    React.createElement(Text, { style: styles.paragraph },
      'The application is natively tailored for Indian commercial standards: support for GSTIN, PAN, bank IFSC codes, UPI IDs, and Indian numbering system currency notation (Crores, Lakhs, Thousands, Hundreds) converted via amountToWords() in src/lib/amount-to-words.ts.'
    ),
    React.createElement(Text, { style: styles.sectionTitle }, '3. AI Engineer & GenAI Interview: Strategic Positioning'),
    React.createElement(Text, { style: styles.paragraph },
      'When presenting this project in an AI / GenAI Engineer interview, frame Paperlessdoc as a high-performance, privacy-centric production foundation ready for advanced AI orchestration. You made deliberate architectural trade-offs: selecting ultra-fast, zero-cost deterministic heuristics where appropriate, and designing clean interfaces where Generative AI provides 10x leverage.'
    ),
    React.createElement(View, { style: styles.callout },
      React.createElement(Text, { style: styles.calloutText },
        'Key Interview Talking Point: "Many developers reflexively pipe every problem into an LLM, incurring high latency, GPU cost, and privacy liabilities. In Paperlessdoc, we chose deterministic, client-side algorithms for real-time tasks like signature extraction and seal generation, while reserving GenAI for high-cognitive tasks: multimodal invoice ingestion, receipt understanding, and natural language agentic billing."'
      )
    ),
    React.createElement(Text, { style: styles.sectionTitle }, '4. GenAI Extensions & Architectural Blueprints'),
    React.createElement(Text, { style: styles.subSectionTitle }, 'Blueprint 1: Multimodal Document AI & Receipt Parsing'),
    React.createElement(Text, { style: styles.paragraph },
      'Integrate Multimodal LLMs (Gemini 2.0 Flash or GPT-4o) with Structured Outputs (JSON Schema / Zod). Users drag-and-drop any vendor receipt or purchase bill, the model parses vendors, invoice numbers, line items, and taxes, and auto-populates the InvoiceEditor form.'
    ),
    React.createElement(View, { style: styles.codeBlock },
      React.createElement(Text, null,
        `// Gemini 2.0 Structured Output Schema for Invoice Ingestion:\n` +
        `const responseSchema = {\n` +
        `  type: "OBJECT",\n` +
        `  properties: {\n` +
        `    vendorName: { type: "STRING" },\n` +
        `    invoiceDate: { type: "STRING" },\n` +
        `    items: { type: "ARRAY", items: { properties: { description: { type: "STRING" }, quantity: { type: "NUMBER" }, unitPrice: { type: "NUMBER" } } } },\n` +
        `    taxAmount: { type: "NUMBER" },\n` +
        `    total: { type: "NUMBER" }\n` +
        `  },\n` +
        `  required: ["vendorName", "items", "total"]\n` +
        `};`
      )
    ),
    React.createElement(FooterBlock)
  );
}

function Page3() {
  return React.createElement(Page, { size: 'A4', style: styles.page },
    React.createElement(Text, { style: styles.sectionTitle }, '4. GenAI Extensions (Continued)'),
    React.createElement(Text, { style: styles.subSectionTitle }, 'Blueprint 2: Natural Language Agentic Billing (Chat-to-Invoice)'),
    React.createElement(Text, { style: styles.paragraph },
      'Implement an autonomous agent utilizing Tool Calling (Function Calling) over existing Server Actions. A user types: "Create an invoice for Reliance Industries for 40 hours of cloud consulting at 3500 INR/hr with 18% GST and apply my authorized signature." The agent maps this into saveInvoiceAction() and triggers the PDF engine.'
    ),
    React.createElement(Text, { style: styles.subSectionTitle }, 'Blueprint 3: RAG & Financial Intelligence Assistant'),
    React.createElement(Text, { style: styles.paragraph },
      'Deploy a vector-embedded search pipeline over historic invoices using text-embedding-004 or OpenAI text-embedding-3-small stored in a local vector index (like sqlite-vss or Chroma). Allows small business owners to query: "What was our highest billing service last quarter?" or "Which clients have overdue drafts from August?"'
    ),
    React.createElement(Text, { style: styles.subSectionTitle }, 'Blueprint 4: Edge AI for Intelligent Document Matting'),
    React.createElement(Text, { style: styles.paragraph },
      'Upgrade from simple brightness thresholding to on-device neural segmentation using Transformers.js / ONNX Runtime Web with models like RMBG-1.4 or BiRefNet. Running via WebGPU inside the user\'s browser removes patterned or uneven backgrounds without sending signatures over the network.'
    ),
    React.createElement(Text, { style: styles.sectionTitle }, '5. High-Frequency Interview Questions & Master Answers'),
    React.createElement(View, { style: styles.qaBox },
      React.createElement(Text, { style: styles.question }, 'Q1: Why didn\'t you use an AI Vision Model (e.g., SAM or U-Net) for signature background removal?'),
      React.createElement(Text, { style: styles.answer },
        'Answer: For signing white-paper ink, neural networks introduce huge overhead: downloading 50MB+ weights, GPU requirements, cold-start latency, and non-deterministic boundary edge bleed. Canvas luminance thresholding runs in < 5ms at 60 FPS directly in the browser, requires zero network bandwidth, costs zero dollars, and gives the user an interactive threshold slider for instantaneous visual control.'
      )
    ),
    React.createElement(View, { style: styles.qaBox },
      React.createElement(Text, { style: styles.question }, 'Q2: How would you prevent hallucinations if adding LLM-based receipt parsing to this production system?'),
      React.createElement(Text, { style: styles.answer },
        'Answer: 1) Enforce Strict JSON Schema / Structured Outputs at the API decoding layer. 2) Re-validate the LLM output with our existing Zod schema (invoiceSchema). 3) Implement a mathematical cross-validation step: verify that sum(item.quantity * item.unitPrice) + tax - discount == total. If the math fails, flag discrepancies for human-in-the-loop verification.'
      )
    ),
    React.createElement(FooterBlock)
  );
}

function Page4() {
  return React.createElement(Page, { size: 'A4', style: styles.page },
    React.createElement(Text, { style: styles.sectionTitle }, '5. Interview Questions & Master Answers (Continued)'),
    React.createElement(View, { style: styles.qaBox },
      React.createElement(Text, { style: styles.question }, 'Q3: Why choose a flat-file JSON repository over a traditional SQL or NoSQL database?'),
      React.createElement(Text, { style: styles.answer },
        'Answer: For single-tenant small business invoicing, simplicity and zero administration are paramount. SQL databases require connection pools, migration runners, and running background daemons. By abstracting data access through the Repository Pattern (FileSystemStorage<T>), we ensure 100% data portability, zero-config deployment, and easy atomic backups. If scaling to multi-tenant cloud SaaS, only the repository implementation needs to be swapped for Prisma/PostgreSQL without modifying business logic.'
      )
    ),
    React.createElement(View, { style: styles.qaBox },
      React.createElement(Text, { style: styles.question }, 'Q4: How does the live split-screen PDF preview maintain high performance without blocking the UI?'),
      React.createElement(Text, { style: styles.answer },
        'Answer: In InvoiceEditor.tsx, input changes trigger client-side memoized calculations. The PDF generation request is debounced with a 1000ms timer. The backend compiles the PDF asynchronously via streaming chunks (renderToStream), and the client converts the resulting ArrayBuffer into an ephemeral Blob URL (URL.createObjectURL) embedded in an iframe. Previous blob URLs are explicitly revoked (URL.revokeObjectURL) to prevent browser memory leaks.'
      )
    ),
    React.createElement(View, { style: styles.qaBox },
      React.createElement(Text, { style: styles.question }, 'Q5: How would you architect an Agentic Invoice Assistant with Tool Calling?'),
      React.createElement(Text, { style: styles.answer },
        'Answer: Expose existing Next.js Server Actions (getCustomersAction, saveInvoiceAction, getServicesAction) as tools with descriptive JSON parameter schemas. The orchestrating LLM analyzes the user prompt, calls getCustomersAction to find the relevant customer ID, calls getServicesAction to retrieve catalog rates, generates the invoice object, calls saveInvoiceAction, and returns the direct PDF download link.'
      )
    ),
    React.createElement(View, { style: styles.calloutWarn },
      React.createElement(Text, { style: styles.calloutWarnText },
        'Summary for Interviewers: Paperlessdoc showcases mastery across the entire software spectrum: from low-level canvas pixel manipulation and mathematical vector graphics, to React 19 / Next.js 16 full-stack architecture, streaming binary PDF generation, and a clear, pragmatic strategy for AI/GenAI integration.'
      )
    ),
    React.createElement(FooterBlock)
  );
}

const FullGuideDocument = React.createElement(Document, {
  title: 'Paperlessdoc Technical Documentation & Interview Guide',
  author: 'Paperlessdoc Engineering',
  subject: 'Full-Stack Architecture & AI Engineer Interview Preparation'
},
  React.createElement(Page1),
  React.createElement(Page2),
  React.createElement(Page3),
  React.createElement(Page4)
);

async function run() {
  const outputPath = path.join(__dirname, '..', 'Paperlessdoc_Technical_Documentation_and_Interview_Guide.pdf');
  console.log('Rendering PDF to:', outputPath);
  await renderToFile(FullGuideDocument, outputPath);
  console.log('PDF rendered successfully!');
}

run().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});

