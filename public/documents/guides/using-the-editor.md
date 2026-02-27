---
title: 'Using the Document Editor'
description: 'Learn how to create and edit documentation using the built-in editor'
author: 'Documentation Team'
date: '2025-01-23'
category: 'Getting Started'
tags: ['editor', 'documentation', 'writing']
---

# Using the Document Editor

The CookBook documentation system includes a powerful built-in editor for creating and editing documentation in Markdoc format. This editor is only available in development environments for security reasons.

## Accessing the Editor

The document editor is available at `/editor` and can be accessed in the following ways:

### Navigation Links

- **Home Page**: Look for the "📝 Create Doc" link in the navigation
- **Docs Page**: The same link appears in the documentation listing
- **Individual Documents**: Click the "✏️ Edit Document" button on any document page

{% callout type="info" %}
The editor and edit links only appear in development environments (NODE_ENV=development).
{% /callout %}

## Creating New Documents

### 1. Document Metadata

Fill out the metadata form at the top of the editor:

- **File Name**: The filename for your document (automatically adds .md extension)
- **Title**: The display title for your document
- **Author**: Your name or the content author
- **Category**: Used for grouping documents
- **Description**: Brief summary of the document
- **Tags**: Comma-separated keywords for searchability

### 2. Content Writing

Use the editor tabs to switch between:

- **Edit Mode**: Write your content in Markdoc format
- **Preview Mode**: See how your document will appear

### 3. Quick Insert Tools

Use the sidebar tools to quickly insert:

- **Info Callouts**: Highlight important information
- **Warning Callouts**: Draw attention to important notices
- **Error Callouts**: Mark critical information
- **Success Callouts**: Celebrate achievements
- **Figures**: Add images with captions
- **Code Blocks**: Include code examples

## Editing Existing Documents

### File Browser

Click the "📁 Browse Files" button to see all existing documents. You can:

- Browse through the file hierarchy
- Click any file to load it for editing
- See the file path and display name

### Direct Editing

From any document page, click the "✏️ Edit Document" button to open it directly in the editor.

## Markdoc Syntax Reference

### Basic Formatting

```markdoc
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*
`inline code`

[Link text](https://example.com)
![Alt text](image-url)
```

### Lists

```markdoc
- Unordered list item
- Another item
  - Nested item

1. Ordered list item
2. Another numbered item
```

### Callouts

```markdoc
{% callout type="info" %}
This is an information callout
{% /callout %}

{% callout type="warning" %}
This is a warning callout
{% /callout %}

{% callout type="error" %}
This is an error callout
{% /callout %}

{% callout type="success" %}
This is a success callout
{% /callout %}
```

### Figures

```markdoc
{% figure src="/path/to/image.jpg" alt="Description" caption="Optional caption" /%}
```

### Code Blocks

````markdoc
```javascript
function example() {
  console.log("Hello, world!");
}
````

```

## File Organization

### Folder Structure
Organize your documents using folders:

```

src/documents/
├── getting-started/
│ ├── introduction.md
│ └── setup.md
├── guides/
│ ├── advanced-features.md
│ └── best-practices.md
└── reference/
└── api-documentation.md

```

### Naming Conventions
- Use lowercase filenames
- Replace spaces with hyphens
- Use descriptive names
- Group related content in folders

## Best Practices

### Writing Tips
1. **Start with frontmatter**: Always include title, description, and category
2. **Use clear headings**: Structure your content with logical heading hierarchy
3. **Add examples**: Include code examples and practical demonstrations
4. **Include callouts**: Highlight important information appropriately
5. **Tag effectively**: Use relevant tags for better discoverability

### Content Structure
1. **Introduction**: Brief overview of the topic
2. **Main Content**: Detailed information with examples
3. **References**: Links to related documentation
4. **Summary**: Key takeaways or next steps

## Saving and Publishing

### Automatic Saving
Documents are automatically saved to the `src/documents` folder when you click "Save Document".

### File Validation
The editor validates your Markdoc syntax before saving:
- Checks for valid frontmatter format
- Verifies Markdoc syntax is correct
- Prevents saving invalid content

### Immediate Availability
Once saved, documents are immediately available:
- Appears in the documentation listing
- Searchable through the search function
- Accessible via generated URLs

{% callout type="success" %}
Your saved documents are immediately available to all users visiting the documentation site!
{% /callout %}

## Troubleshooting

### Common Issues

**Editor not accessible**
- Ensure you're in a development environment
- Check that NODE_ENV is set to 'development'

**Syntax errors in preview**
- Use the preview tab to check formatting
- Refer to the Markdoc syntax guide
- Check callout and component syntax

**File not saving**
- Verify filename doesn't contain special characters
- Ensure content is not empty
- Check browser console for error messages

### Getting Help

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Markdoc syntax in the preview
3. Ensure all required metadata fields are filled
4. Try creating a simple document first

{% callout type="info" %}
The editor includes built-in validation to help prevent common syntax errors.
{% /callout %}
```
