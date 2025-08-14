import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {defineIndexer, devLocalIndexerRef, devLocalRetrieverRef} from 'genkit/dev-local-vector-store';
import {Document} from 'genkit/experimental';
import {z} from 'genkit/zod';
import * as fs from 'fs/promises';
import * as path from 'path';
import pdf from 'pdf-parse';

// Define the indexer for our PDF content
export const pdfIndexer = devLocalIndexerRef('gre_quant_rules');

// Define the retriever which will search the index
export const pdfRetriever = devLocalRetrieverRef('gre_quant_rules');

// Define an indexer that uses a specific embedding model
const greQuantBookIndexer = defineIndexer(
  {
    name: 'pdfIndexer',
    indexer: pdfIndexer,
    embedder: googleAI.embedder('text-embedding-004'),
  },
  async (filePath: string) => {
    // Read the PDF file and extract text
    const pdfFile = path.resolve(filePath);
    const dataBuffer = await fs.readFile(pdfFile);
    const pdfData = await pdf(dataBuffer);

    // Basic chunking: split text by lines
    const chunks = pdfData.text.split('\n').filter(chunk => chunk.trim() !== '');

    // Create Genkit documents from the chunks
    const documents = chunks.map((text) => {
        return Document.fromText(text);
    });
    
    // Return the documents to be indexed
    return {
        documents,
    };
  }
);


// Define the flow that runs the indexing process
export const indexPdf = ai.defineFlow(
  {
    name: 'indexPdf',
    inputSchema: z.string().describe('The path to the PDF file'),
    outputSchema: z.void(),
  },
  async (filePath) => {
    await greQuantBookIndexer.run(filePath);
  }
);
