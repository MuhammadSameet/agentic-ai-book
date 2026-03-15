---
sidebar_label: Vector Database
sidebar_position: 5
title: Vector Database MCP Server
description: Qdrant vector database for semantic search and embeddings
---

# Vector Database (Qdrant) - MCP Server

The **Vector Database** MCP (Model Context Protocol) server provides access to Qdrant vector database for storing and retrieving document embeddings.

## Overview

This MCP server enables semantic search capabilities by storing textbook content as vector embeddings in Qdrant, allowing for intelligent similarity-based retrieval.

## Features

| Feature | Description |
|---------|-------------|
| 🗄️ Vector Storage | Store document embeddings efficiently |
| 🔍 Similarity Search | Find similar content using cosine similarity |
| 📊 Collections | Organize embeddings by topic/chapter |
| ⚡ Fast Retrieval | Sub-second query response times |

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Document  │────▶│  Embedding   │────▶│   Qdrant    │
│   Text      │     │   Model      │     │  Vector DB  │
└─────────────┘     └──────────────┘     └─────────────┘
```

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `query` | string | Yes | - | Search query text |
| `collection` | string | No | `textbook` | Vector collection name |
| `limit` | number | No | `5` | Number of results to return |
| `threshold` | number | No | `0.7` | Similarity threshold |

## Example Usage

```javascript
// Example: Search for similar content
const response = await mcpClient.query('vector-database', {
  query: 'PID control for balancing robots',
  collection: 'chapter-6',
  limit: 3,
  threshold: 0.75
});

console.log(response.results);
// Returns: [{ text, similarity, source, ... }]
```

## Collections

The textbook content is organized into collections:

| Collection | Description |
|------------|-------------|
| `chapter-1` | Introduction to Robotics |
| `chapter-2` | Mechanical Design |
| `chapter-3` | Electronics & Circuits |
| `chapter-4` | Programming & Control |
| `chapter-5` | Sensors & Perception |
| `chapter-6` | Actuators & Control Systems |
| `chapter-7` | Navigation & Motion Planning |
| `chapter-8` | Artificial Intelligence |
| `chapter-9` | System Integration |
| `chapter-10` | Applications & Case Studies |

## Qdrant Setup

### Docker Installation

```bash
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant
```

### Configuration

```javascript
const { QdrantClient } = require('@qdrant/js-client-rest');

const client = new QdrantClient({
  url: 'http://localhost:6333',
});

// Create collection
await client.createCollection('textbook', {
  vectors: {
    size: 1536, // OpenAI embedding size
    distance: 'Cosine',
  },
});
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/vector/search` | POST | Search vectors by query |
| `/api/vector/upload` | POST | Upload new embeddings |
| `/api/vector/delete` | DELETE | Remove embeddings |
| `/api/vector/collections` | GET | List collections |

## Related MCP Servers

- [RAG Chatbot](/docs/mcp/rag-chatbot) - AI-powered chatbot
- [Physical AI Basics](/docs/mcp/physical-ai-basics) - Fundamental concepts
- [Motion Planning](/docs/mcp/motion-planning) - Path planning algorithms

---

*This MCP server is part of the Physical AI Textbook project. For more information, visit the [main documentation](/docs/intro).*
