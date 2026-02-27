# Sample Documentation File

This is a sample markdown file to demonstrate the documentation webapp. You can replace this with your actual documentation files stored in Azure Blob Storage.

## Features

This documentation webapp includes:

1. **Markdoc Integration** - Parse and render markdown with extended features
2. **Azure Blob Storage** - Read documentation files from the cloud
3. **Next.js App Router** - Modern React framework with server-side rendering
4. **Tailwind CSS** - Utility-first CSS framework for styling
5. **TypeScript** - Type-safe development

## Getting Started

To get started with your documentation:

### 1. Configure Azure Blob Storage

Create a `.env.local` file with your Azure Storage credentials:

```env
AZURE_STORAGE_CONNECTION_STRING=your_connection_string_here
AZURE_STORAGE_CONTAINER_NAME=docs
```

### 2. Upload Documentation Files

Upload your markdown files to your Azure Blob Storage container. Files should have front matter like this:

```yaml
---
title: 'Your Document Title'
description: 'A brief description of your document'
author: 'Aravindh'
date: '2025-01-01'
category: 'Getting Started'
tags: ['tutorial', 'setup']
---
```

### 3. Access Your Documentation

Navigate to your documentation by visiting the home page. Each document will be accessible via a generated URL.

{% callout type="info" %}
This is a sample callout. You can use these to highlight important information.
{% /callout %}

## Advanced Features

### Custom Markdoc Components

The webapp supports custom Markdoc components:

- **Callouts** - Highlight important information
- **Figures** - Display images with captions
- **Custom headings** - Auto-generated anchor links
- **External links** - Automatically marked with an external icon

### Search and Navigation

- Browse documents by category
- Search across all documentation
- Filter by tags
- Responsive design for mobile and desktop

---

_This sample file demonstrates the capabilities of your documentation webapp. Replace it with your actual content!_
