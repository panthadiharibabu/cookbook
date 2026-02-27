---
title: 'API Documentation'
description: 'Complete API reference and examples'
author: 'API Team'
date: '2025-01-23'
category: 'Reference'
tags: ['api', 'reference', 'documentation']
---

# API Documentation

Complete reference for the documentation system APIs.

## Document Service API

### getDocument(path: string)

Retrieves a single document by its path.

```typescript
const document = await documentService.getDocument('getting-started.md');
```

**Parameters:**

- `path` (string) - The relative path to the document

**Returns:** `ParsedDocument | null`

### listDocuments(prefix?: string)

Lists all available documents, optionally filtered by prefix.

```typescript
const documents = await documentService.listDocuments();
const guideDocs = await documentService.listDocuments('guides/');
```

**Parameters:**

- `prefix` (string, optional) - Filter documents by path prefix

**Returns:** `DocumentInfo[]`

### searchDocuments(query: string, prefix?: string)

Searches documents by query string.

```typescript
const results = await documentService.searchDocuments('getting started');
```

**Parameters:**

- `query` (string) - Search term
- `prefix` (string, optional) - Limit search to specific path prefix

**Returns:** `DocumentInfo[]`

## Data Types

### DocumentInfo

```typescript
interface DocumentInfo {
    path: string;
    metadata: DocumentMetadata;
    lastModified?: Date;
}
```

### DocumentMetadata

```typescript
interface DocumentMetadata {
    title?: string;
    description?: string;
    author?: string;
    date?: string;
    category?: string;
    tags?: string[];
}
```

### ParsedDocument

```typescript
interface ParsedDocument {
    content: any; // Markdoc AST
    metadata: DocumentMetadata;
    frontmatter: any;
}
```

## Media Upload API

### uploadMedia(file: File)

Uploads media files to Azure Blob Storage.

```typescript
const mediaUrl = await mediaService.uploadMedia(file);
```

**Parameters:**

- `file` (File) - The media file to upload

**Returns:** `Promise<string>` - The URL of the uploaded media

### generateMediaUrl(fileName: string)

Generates a URL for accessing media files.

```typescript
const url = await mediaService.generateMediaUrl('image.jpg');
```

**Parameters:**

- `fileName` (string) - Name of the media file

**Returns:** `Promise<string>` - The accessible URL

{% callout type="info" %}
Media upload requires authentication and is only available to authorized users.
{% /callout %}
