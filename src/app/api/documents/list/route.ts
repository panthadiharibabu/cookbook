import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

// Only allow in development and local environments
function isDevelopmentEnvironment() {
    return (
        process.env.NODE_ENV === 'development' ||
        process.env.VERCEL_ENV === 'development' ||
        !process.env.NODE_ENV
    );
}

export async function GET(request: NextRequest) {
    if (!isDevelopmentEnvironment()) {
        return NextResponse.json(
            { error: 'Document listing not available in production' },
            { status: 403 }
        );
    }

    try {
        const documentsPath = path.join(process.cwd(), 'src', 'documents');
        const files = await getAllMarkdownFiles(documentsPath);

        return NextResponse.json({ files });
    } catch (error) {
        console.error('Error listing documents:', error);
        return NextResponse.json(
            {
                error: 'Failed to list documents',
                details:
                    error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}

async function getAllMarkdownFiles(
    dir: string,
    baseDir?: string
): Promise<string[]> {
    const files: string[] = [];
    const currentBaseDir = baseDir || dir;

    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            const relativePath = path.relative(currentBaseDir, fullPath);

            if (entry.isDirectory()) {
                // Recursively search subdirectories
                const subFiles = await getAllMarkdownFiles(
                    fullPath,
                    currentBaseDir
                );
                files.push(...subFiles);
            } else if (
                entry.isFile() &&
                (entry.name.endsWith('.md') || entry.name.endsWith('.mdoc'))
            ) {
                files.push(relativePath.replace(/\\/g, '/'));
            }
        }
    } catch (error) {
        // Directory doesn't exist or is empty
        console.log(`Directory ${dir} does not exist or is empty`);
    }

    return files.sort();
}
