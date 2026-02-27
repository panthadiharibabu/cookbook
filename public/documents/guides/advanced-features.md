---
title: 'Advanced Features'
description: 'Explore advanced features and capabilities'
author: 'Testing Team'
date: '2025-01-23'
category: 'Guides'
tags: ['advanced', 'features', 'customization']
---

# Advanced Features

This documentation system includes several advanced features to enhance your content.

## Custom Markdoc Components

### Callouts

Use callouts to highlight important information:

{% callout type="info" %}
This is an informational callout with useful tips.
{% /callout %}

{% callout type="warning" %}
This is a warning callout for important notices.
{% /callout %}

{% callout type="error" %}
This is an error callout for critical information.
{% /callout %}

{% callout type="success" %}
This is a success callout for positive messages.
{% /callout %}

### Figures

Include images with captions:

{% figure src="/images/sample.jpg" alt="Sample Image" caption="This is a sample figure with caption" /%}

## Advanced Organization

### Categories

Documents are automatically grouped by category. Use the `category` field in frontmatter:

```yaml
---
category: 'API Reference'
---
```

### Tags

Add multiple tags for better discoverability:

```yaml
---
tags: ['javascript', 'api', 'tutorial']
---
```

### Nested Paths

Organize documents in folders for better structure:

- `guides/getting-started.md` → `/docs/guides--getting-started`
- `api/authentication.md` → `/docs/api--authentication`

## Search Functionality

The system includes full-text search across:

- Document titles
- Descriptions
- Content
- Tags
- Categories

## Performance Features

- **Server-side rendering** for fast initial page loads
- **Static generation** for optimal performance
- **Incremental builds** for efficient updates

{% callout type="info" %}
All documents are processed at build time for maximum performance.
{% /callout %}
