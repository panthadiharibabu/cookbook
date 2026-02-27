import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { getMarkdocService } from '@/lib/markdoc';

// Only allow in development and local environments
function isDevelopmentEnvironment() {
    return (
        process.env.NODE_ENV === 'development' ||
        process.env.VERCEL_ENV === 'development' ||
        !process.env.NODE_ENV
    );
}

export async function POST(request: NextRequest) {
    if (!isDevelopmentEnvironment()) {
        return NextResponse.json(
            { error: 'Document creation not available in production' },
            { status: 403 }
        );
    }

    try {
        const { fileName, content, frontmatter } = await request.json();

        if (!fileName || !content) {
            return NextResponse.json(
                { error: 'fileName and content are required' },
                { status: 400 }
            );
        }

        // Sanitize filename
        const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9\-_\/\.]/g, '');
        if (!sanitizedFileName.endsWith('.md')) {
            return NextResponse.json(
                { error: 'File must have .md extension' },
                { status: 400 }
            );
        }

        // Construct full document content with frontmatter
        let fullContent = '';
        if (frontmatter && Object.keys(frontmatter).length > 0) {
            fullContent += '---\n';
            for (const [key, value] of Object.entries(frontmatter)) {
                if (Array.isArray(value)) {
                    fullContent += `${key}: [${value.map(v => `"${v}"`).join(', ')}]\n`;
                } else {
                    fullContent += `${key}: "${value}"\n`;
                }
            }
            fullContent += '---\n\n';
        }
        fullContent += content;

        // Validate content with Markdoc
        try {
            const markdocService = getMarkdocService();
            markdocService.parseDocument(fullContent);
        } catch (parseError) {
            return NextResponse.json(
                {
                    error: 'Invalid Markdoc content',
                    details:
                        parseError instanceof Error
                            ? parseError.message
                            : 'Unknown parse error',
                },
                { status: 400 }
            );
        }

        // Ensure documents directory exists
        const documentsPath = path.join(process.cwd(), 'src', 'documents');
        const filePath = path.join(documentsPath, sanitizedFileName);
        const fileDir = path.dirname(filePath);

        await fs.mkdir(fileDir, { recursive: true });

        // Write file
        await fs.writeFile(filePath, fullContent, 'utf-8');

        return NextResponse.json({
            success: true,
            fileName: sanitizedFileName,
            path: path.relative(documentsPath, filePath).replace(/\\/g, '/'),
        });
    } catch (error) {
        console.error('Error creating document:', error);
        return NextResponse.json(
            {
                error: 'Failed to create document',
                details:
                    error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest) {
    if (!isDevelopmentEnvironment()) {
        return NextResponse.json(
            { error: 'Document editing not available in production' },
            { status: 403 }
        );
    }

    try {
        const { fileName, content, frontmatter } = await request.json();

        if (!fileName || !content) {
            return NextResponse.json(
                { error: 'fileName and content are required' },
                { status: 400 }
            );
        }

        // Construct full document content with frontmatter
        let fullContent = '';
        if (frontmatter && Object.keys(frontmatter).length > 0) {
            fullContent += '---\n';
            for (const [key, value] of Object.entries(frontmatter)) {
                if (Array.isArray(value)) {
                    fullContent += `${key}: [${value.map(v => `"${v}"`).join(', ')}]\n`;
                } else {
                    fullContent += `${key}: "${value}"\n`;
                }
            }
            fullContent += '---\n\n';
        }
        fullContent += content;

        // Validate content with Markdoc
        try {
            const markdocService = getMarkdocService();
            markdocService.parseDocument(fullContent);
        } catch (parseError) {
            return NextResponse.json(
                {
                    error: 'Invalid Markdoc content',
                    details:
                        parseError instanceof Error
                            ? parseError.message
                            : 'Unknown parse error',
                },
                { status: 400 }
            );
        }

        const documentsPath = path.join(process.cwd(), 'src', 'documents');
        const filePath = path.join(documentsPath, fileName);

        // Check if file exists
        try {
            await fs.access(filePath);
        } catch {
            return NextResponse.json(
                { error: 'File not found' },
                { status: 404 }
            );
        }

        // Update file
        await fs.writeFile(filePath, fullContent, 'utf-8');

        return NextResponse.json({
            success: true,
            fileName,
            path: path.relative(documentsPath, filePath).replace(/\\/g, '/'),
        });
    } catch (error) {
        console.error('Error updating document:', error);
        return NextResponse.json(
            {
                error: 'Failed to update document',
                details:
                    error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    if (!isDevelopmentEnvironment()) {
        return NextResponse.json(
            { error: 'Document access not available in production' },
            { status: 403 }
        );
    }

    try {
        const { searchParams } = new URL(request.url);
        const fileName = searchParams.get('fileName');

        if (!fileName) {
            return NextResponse.json(
                { error: 'fileName parameter is required' },
                { status: 400 }
            );
        }

        const documentsPath = path.join(process.cwd(), 'src', 'documents');
        const filePath = path.join(documentsPath, fileName);

        // Check if file exists
        try {
            await fs.access(filePath);
        } catch {
            return NextResponse.json(
                { error: 'File not found' },
                { status: 404 }
            );
        }

        const content = await fs.readFile(filePath, 'utf-8');

        // Parse frontmatter and content
        const markdocService = getMarkdocService();
        const parsed = markdocService.parseDocument(content);

        return NextResponse.json({
            fileName,
            content: content.replace(/^---[\s\S]*?---\n\n?/, ''), // Remove frontmatter
            frontmatter: parsed.metadata,
            fullContent: content,
        });
    } catch (error) {
        console.error('Error reading document:', error);
        return NextResponse.json(
            {
                error: 'Failed to read document',
                details:
                    error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}
