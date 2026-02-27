---
title: 'Getting Started Guide'
description: 'Learn how to use this documentation system'
author: 'Documentation Team'
date: '2025-01-23'
category: 'Getting Started'
tags: ['tutorial', 'setup', 'introduction']
---

# Getting Started Guide

Welcome to our documentation system! This guide will help you get up and running quickly.

## Overview

This documentation webapp is built with:

- **Next.js 15** - Modern React framework
- **Markdoc** - Advanced markdown processing
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling

## Quick Start

### 1. Adding Documents

Documents are stored in the `src/documents` folder. Each document should be a Markdown file with frontmatter:

```markdown
---
title: 'Your Document Title'
description: 'Brief description'
author: 'Aravindh'
date: '2025-01-23'
category: 'Category Name'
tags: ['tag1', 'tag2']
---

# Your Content Here

Your markdown content goes here...
```

### 2. Document Structure

You can organize documents in folders:

```
src/documents/
├── getting-started/
│   ├── introduction.md
│   └── setup.md
├── guides/
│   ├── advanced-features.md
│   └── best-practices.md
└── reference/
    └── api-documentation.md
```

### 3. Supported Features

{% callout type="info" %}
This system supports all standard Markdown features plus custom components like this callout!
{% /callout %}

## Next Steps

- Explore the [Advanced Features](./guides/advanced-features) guide
- Check out the [API Reference](./reference/api-documentation)
- Learn about [Best Practices](./guides/best-practices)

{% callout type="success" %}
You're all set! Start creating your own documentation.
{% /callout %}
