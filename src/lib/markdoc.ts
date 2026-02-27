import Markdoc from '@markdoc/markdoc';
import matter from 'gray-matter';
import yaml from 'yaml';
import React from 'react';

export interface DocumentMetadata {
    title?: string;
    description?: string;
    author?: string;
    date?: string;
    tags?: string[];
    category?: string;
    [key: string]: any;
}

export interface ParsedDocument {
    content: any; // Markdoc AST
    metadata: DocumentMetadata;
    html: string;
}

export class MarkdocService {
    private config: any;

    constructor() {
        this.config = {
            tags: {
                callout: {
                    render: 'Callout',
                    attributes: {
                        type: {
                            type: String,
                            default: 'info',
                        },
                    },
                },
                figure: {
                    render: 'Figure',
                    attributes: {
                        src: { type: String, required: true },
                        alt: { type: String },
                        caption: { type: String },
                    },
                },
            },
            nodes: {
                heading: {
                    render: 'Heading',
                    attributes: {
                        id: { type: String },
                        level: { type: Number },
                    },
                },
                link: {
                    render: 'Link',
                    attributes: {
                        href: { type: String, required: true },
                        title: { type: String },
                    },
                },
            },
        };
    }

    parseDocument(content: string): ParsedDocument {
        // Parse front matter
        const { data: metadata, content: markdownContent } = matter(content);

        // Parse the markdown content with Markdoc
        const ast = Markdoc.parse(markdownContent);

        // Transform the AST
        const transformedContent = Markdoc.transform(ast, this.config);

        // Render to HTML for SSR or static generation
        const html = Markdoc.renderers.html(transformedContent);

        return {
            content: transformedContent,
            metadata: metadata as DocumentMetadata,
            html,
        };
    }

    renderToReact(content: any): any {
        return Markdoc.renderers.react(content, React);
    }

    addCustomTag(name: string, config: any) {
        this.config.tags[name] = config;
    }

    addCustomNode(name: string, config: any) {
        this.config.nodes[name] = config;
    }
}

// Singleton instance
let markdocService: MarkdocService | null = null;

export function getMarkdocService(): MarkdocService {
    if (!markdocService) {
        markdocService = new MarkdocService();
    }
    return markdocService;
}

// Utility function to generate table of contents
export function generateTableOfContents(
    ast: any
): Array<{ title: string; id: string; level: number }> {
    const headings: Array<{ title: string; id: string; level: number }> = [];

    function walk(node: any) {
        if (node.type === 'heading') {
            const title = node.children
                ?.map((child: any) =>
                    child.type === 'text' ? child.attributes.content : ''
                )
                .join('')
                .trim();

            if (title) {
                const id = title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-|-$/g, '');
                headings.push({
                    title,
                    id,
                    level: node.attributes.level,
                });
            }
        }

        if (node.children) {
            node.children.forEach(walk);
        }
    }

    walk(ast);
    return headings;
}
