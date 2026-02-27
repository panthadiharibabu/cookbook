# Documentation Hub - CookBook

[![Build Status](https://dev.azure.com/Agenthink/Agenthink/_apis/build/status%2FCookBook?branchName=dev)](https://dev.azure.com/Agenthink/Agenthink/_build/latest?definitionId=46&branchName=dev)

A modern, feature-rich documentation portal built with Next.js 15, TypeScript, and Markdoc. This application provides a comprehensive solution for creating, editing, and managing documentation with advanced features like file-scoped authentication, Azure Blob Storage integration, and a beautiful sidebar navigation.

## ✨ Features

### 📝 Document Management

- **Create & Edit Documents**: Full-featured Markdown editor with live preview
- **Markdoc Integration**: Advanced markdown rendering with custom components
- **File-Scoped Locking**: PIN-based authentication (22993322) for existing document editing
- **Category Organization**: Automatic document categorization with collapsible sidebar navigation
- **Metadata Support**: Rich frontmatter support for titles, descriptions, authors, categories, and tags

### 🎨 User Interface

- **Modern Sidebar Layout**: Persistent navigation with logo and category organization
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Live Preview**: Real-time document preview while editing
- **Search Functionality**: Quick document discovery and search capabilities
- **Hover Effects**: Smooth transitions and interactive feedback

### ☁️ Cloud Integration

- **Azure Blob Storage**: Media upload and management
- **Local Documents**: Dual-path document serving (src/documents + public/documents fallback)
- **Environment Detection**: Automatic adaptation to local, dev, and production environments

### 🔒 Security & Authentication

- **PIN Protection**: Secure editing with configurable PIN authentication
- **Environment-Based Access**: Different security levels for development and production
- **File-Level Permissions**: Individual document locking and access control

### 🛠️ Developer Experience

- **TypeScript**: Full type safety throughout the application
- **Hot Reload**: Fast development with Turbopack
- **Git Hooks**: Automated code formatting and build validation
- **ESLint & Prettier**: Code quality and consistent formatting
- **Error Handling**: Comprehensive error management and user feedback

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Azure Storage Account (for media features)

### Installation

1. **Clone the repository**

    ```bash
    git clone https://dev.azure.com/Agenthink/Agenthink/_git/CookBook
    cd CookBook
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:

    ```env
    # Azure Storage (Optional - for media uploads)
    AZURE_STORAGE_CONNECTION_STRING=your_connection_string_here
    AZURE_STORAGE_CONTAINER_NAME=cookbook

    # Environment
    NEXT_PUBLIC_ENV=dev
    ```

4. **Start Development Server**

    ```bash
    npm run dev
    ```

5. **Access the Application**
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
CookBook/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── docs/              # Documentation pages
│   │   ├── editor/            # Document editor
│   │   ├── media/             # Media management
│   │   └── search/            # Search functionality
│   ├── components/            # Reusable components
│   │   ├── markdoc/          # Markdoc components
│   │   ├── Sidebar.tsx       # Navigation sidebar
│   │   └── DocumentViewer.tsx # Document renderer
│   ├── documents/             # Local documentation files
│   ├── lib/                   # Utility libraries
│   │   ├── auth-service.ts   # Authentication logic
│   │   ├── document-service.ts # Document management
│   │   └── markdoc.ts        # Markdoc configuration
├── public/                    # Static assets
├── .husky/                    # Git hooks
└── infrastructure/            # Azure resources
```

## 🔧 Configuration

### Document Categories

Documents are automatically categorized based on their frontmatter:

```markdown
---
title: 'Getting Started Guide'
description: 'Learn how to use the documentation system'
author: 'Your Name'
date: '2025-01-29'
category: 'Guides'
tags: ['tutorial', 'getting-started']
---

# Your Document Content
```

### Authentication

- **Development**: PIN authentication with code `22993322`
- **Production**: Azure AD integration (configurable)
- **File-Level**: Existing documents are locked by default

### Media Storage

Configure Azure Blob Storage for media uploads:

1. Create an Azure Storage Account
2. Add connection string to `.env.local`
3. Set container name in environment variables

## 🎯 Usage

### Creating Documents

1. Navigate to the **Create Doc** button in the sidebar
2. Fill in document metadata (title, category, tags, etc.)
3. Write content using Markdown syntax
4. Use the preview tab to see rendered output
5. Save the document

### Editing Existing Documents

1. Select a document from the sidebar categories
2. Click the **Edit Document** button
3. Enter PIN when prompted (22993322 in development)
4. Make your changes and save

### Media Management

1. Access the **Media** section from the sidebar
2. Upload images and files to Azure Blob Storage
3. Use the generated URLs in your documents

### Search & Navigation

- Use the sidebar to browse documents by category
- Expand/collapse categories to find specific documents
- Use the search functionality for quick discovery

## 🔨 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier

# Git Hooks
npm run prepare      # Install Husky hooks
```

### Git Workflow

- **Pre-commit**: Automatic code formatting
- **Pre-push**: Build validation and type checking
- **Branch Protection**: Ensure code quality before merging

### Adding Custom Components

Create Markdoc components in `src/components/markdoc/`:

```tsx
// src/components/markdoc/CustomCallout.tsx
export function CustomCallout({ type, children }) {
    return <div className={`callout callout-${type}`}>{children}</div>;
}
```

## 🌐 Deployment

### Azure DevOps Pipeline

The project includes Azure DevOps build configuration:

- Automated builds on dev branch
- Environment-specific deployments
- Build status badges

### Environment Configuration

- **Local**: Full development features enabled
- **Development**: PIN authentication, all features
- **Production**: Restricted access, Azure AD integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and ensure code quality (`npm run lint`)
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style

- Follow TypeScript best practices
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Maintain consistent file structure

## 📋 API Reference

### Documents API

- `GET /api/documents` - List all documents
- `POST /api/documents` - Create new document
- `PUT /api/documents` - Update existing document
- `GET /api/documents/list` - Get document list for sidebar

### Media API

- `POST /api/media` - Upload media file
- `GET /api/media/[fileName]` - Get media URL
- `DELETE /api/media/[fileName]` - Delete media file

### Authentication API

- `GET /api/locks` - Check document lock status
- `POST /api/locks` - Acquire document lock
- `DELETE /api/locks` - Release document lock

## 🐛 Troubleshooting

### Common Issues

**Hydration Errors**

- Ensure server and client render the same content
- Avoid using `Date.now()` or random values in initial render
- Use `useEffect` for client-side only operations

**Document Not Found**

- Check file paths in `src/documents/` folder
- Verify markdown file extensions (.md)
- Ensure proper frontmatter format

**Media Upload Failures**

- Verify Azure Storage connection string
- Check container permissions
- Ensure container exists in Azure Storage

**Authentication Issues**

- Verify PIN code (22993322 for development)
- Check environment configuration
- Clear browser sessionStorage if needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Markdoc](https://markdoc.dev/) - Document rendering
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Azure Blob Storage](https://azure.microsoft.com/services/storage/blobs/) - Media storage
- [TypeScript](https://www.typescriptlang.org/) - Type safety

---

**Built with ❤️ by the Agenthink Team**
