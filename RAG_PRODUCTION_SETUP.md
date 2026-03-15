# Production RAG Chatbot - Setup Guide

## Overview

This guide explains how to set up the production-grade RAG (Retrieval-Augmented Generation) chatbot in your Docusaurus frontend.

## Architecture

```
User Query
    ↓
RAG Agent (Orchestration)
    ↓
Cohere Embeddings (embed-english-v3.0)
    ↓
Qdrant Vector Search (top-k=5)
    ↓
Context Assembly
    ↓
Gemini Pro LLM (Final Answer)
    ↓
Return Response
```

## Prerequisites

- Node.js 18+ and npm
- API keys for:
  - Cohere (embeddings)
  - Qdrant Cloud (vector database)
  - Google Gemini (LLM)
  - OpenAI (optional, for agent)

## Installation

### 1. Install Dependencies

```bash
cd frontend
npm install cohere-ai @qdrant/js-client-rest axios openai
```

### 2. Configure Environment Variables

Create `.env.local` file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your API keys:

```env
COHERE_API_KEY=your-cohere-api-key
QDRANT_URL=https://your-qdrant-url
QDRANT_API_KEY=your-qdrant-api-key
GEMINI_API_KEY=your-gemini-api-key
OPENAI_API_KEY=your-openai-api-key (optional)
```

### 3. Get API Keys

#### Cohere
1. Visit https://dashboard.cohere.com/
2. Sign up/login
3. Create API key in API Keys section

#### Qdrant Cloud
1. Visit https://cloud.qdrant.io/
2. Create account/cluster
3. Get URL and API key from dashboard

#### Google Gemini
1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Create API key

#### OpenAI (Optional)
1. Visit https://platform.openai.com/api-keys
2. Sign up/login
3. Create API key

### 4. Populate Vector Database

Before the chatbot can answer questions, you need to add content to Qdrant:

```bash
# From project root
python seed_data.py
```

Or use the backend API to index your content.

## Usage

### Start Development Server

```bash
cd frontend
npm start
```

The chatbot will be available at: http://localhost:3000

### Test the API

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Physical AI?"}'
```

## File Structure

```
frontend/
├── src/
│   ├── lib/
│   │   ├── embeddings.ts    # Cohere embeddings
│   │   ├── vector.ts        # Qdrant vector search
│   │   ├── llm.ts           # Gemini LLM
│   │   └── rag.ts           # RAG orchestration
│   ├── agents/
│   │   └── ragAgent.ts      # Agent layer
│   ├── pages/
│   │   └── api/
│   │       └── chat.ts      # API endpoint
│   └── components/
│       └── Chatbot/
│           └── RAGChatbot.jsx # UI component
└── .env.local               # Environment variables
```

## Configuration

### RAG Settings (`src/lib/rag.ts`)

```typescript
private config: RagConfig = {
  topK: 5,              // Documents to retrieve
  temperature: 0.3,     // LLM temperature
  maxTokens: 1000,      // Max response length
  similarityThreshold: 0.75  // Minimum similarity
};
```

### Agent Settings (`src/agents/ragAgent.ts`)

```typescript
private config: AgentConfig = {
  model: 'gpt-4o-mini',  // OpenAI model
  debugMode: true        // Debug logging
};
```

## Deployment

### Vercel

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard:
   - `COHERE_API_KEY`
   - `QDRANT_URL`
   - `QDRANT_API_KEY`
   - `GEMINI_API_KEY`
   - `OPENAI_API_KEY` (optional)
4. Deploy

### Environment Variables for Production

Make sure all environment variables are set in your hosting platform.

## Troubleshooting

### "COHERE_API_KEY environment variable is required"

Check that `.env.local` exists and contains all required keys.

### "Collection does not exist"

Populate your Qdrant database with content first.

### Empty Responses

- Lower `similarityThreshold` in `src/lib/rag.ts`
- Add more content to Qdrant
- Check API keys are valid

### Build Errors

```bash
# Clear cache and rebuild
npm run clear
npm start
```

## Performance Settings

| Parameter | Value | Description |
|-----------|-------|-------------|
| Top-K | 5 | Documents to retrieve |
| Temperature | 0.3 | LLM creativity |
| Max Tokens | 1000 | Response length |
| Similarity Threshold | 0.75 | Minimum match score |

## Features

✅ Cohere embeddings (1024 dimensions)
✅ Qdrant vector search
✅ Gemini Pro LLM
✅ OpenAI agent orchestration
✅ Source citations
✅ Confidence scores
✅ Fallback responses
✅ Error handling
✅ Production-ready

## API Reference

### POST /api/chat

**Request:**
```json
{
  "message": "What is Physical AI?"
}
```

**Response:**
```json
{
  "response": "Physical AI refers to...",
  "sources": ["Chapter 1 > Introduction"],
  "confidence": 0.85,
  "reasoning": "Retrieved 2 relevant sources"
}
```

## Support

For issues:
1. Check this guide
2. Review error logs
3. Verify API keys
4. Test each component separately

---

**Status**: ✅ Ready for Production
