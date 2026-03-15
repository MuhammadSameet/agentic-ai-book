// Simple RAG Chat API for Docusaurus Frontend
// This calls the backend RAG API directly

// Docusaurus environment variable access (works in browser)
declare const process: {
  readonly env: {
    readonly BACKEND_URL?: string;
  };
};

// Use environment variable or default to Railway backend URL
const BACKEND_URL = (typeof process !== 'undefined' && process.env?.BACKEND_URL) || 'https://test-backend-production-050c.up.railway.app';

export async function queryRAG(query: string, topK: number = 5) {
  try {
    console.log('[RAG] Processing query:', query);

    // Call backend RAG API directly
    const response = await fetch(`${BACKEND_URL}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: query,
        top_k: topK
      })
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('[RAG] Backend response:', data);

    return {
      answer: data.answer,
      sources: data.sources || [],
      confidence: data.confidence || 0
    };
  } catch (error) {
    console.error('[RAG] Error:', error);
    return {
      answer: `I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please make sure the backend is running at ${BACKEND_URL}.`,
      sources: [],
      confidence: 0
    };
  }
}

function assembleContext(results: any[]): string {
  return results.map((result, i) =>
    `[Source ${i + 1}]\nTitle: ${result.title || ''}\nChapter: ${result.chapter || ''}\nContent: ${result.content}`
  ).join('\n\n---\n\n');
}

function extractSources(results: any[]): string[] {
  return results.map(r => {
    const parts = [];
    if (r.title) parts.push(r.title);
    if (r.chapter) parts.push(r.chapter);
    if (r.section) parts.push(r.section);
    return parts.join(' > ') || 'Unknown source';
  });
}
