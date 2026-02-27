module.exports = {

"[project]/.next-internal/server/app/api/documents/route/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),
"[externals]/fs [external] (fs, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}}),
"[externals]/path [external] (path, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/buffer [external] (buffer, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}}),
"[project]/src/lib/markdoc.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "MarkdocService": ()=>MarkdocService,
    "generateTableOfContents": ()=>generateTableOfContents,
    "getMarkdocService": ()=>getMarkdocService
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$markdoc$2f$markdoc$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@markdoc/markdoc/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gray$2d$matter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gray-matter/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-route] (ecmascript)");
;
;
;
class MarkdocService {
    config;
    constructor(){
        this.config = {
            tags: {
                callout: {
                    render: 'Callout',
                    attributes: {
                        type: {
                            type: String,
                            default: 'info'
                        }
                    }
                },
                figure: {
                    render: 'Figure',
                    attributes: {
                        src: {
                            type: String,
                            required: true
                        },
                        alt: {
                            type: String
                        },
                        caption: {
                            type: String
                        }
                    }
                }
            },
            nodes: {
                heading: {
                    render: 'Heading',
                    attributes: {
                        id: {
                            type: String
                        },
                        level: {
                            type: Number
                        }
                    }
                },
                link: {
                    render: 'Link',
                    attributes: {
                        href: {
                            type: String,
                            required: true
                        },
                        title: {
                            type: String
                        }
                    }
                }
            }
        };
    }
    parseDocument(content) {
        // Parse front matter
        const { data: metadata, content: markdownContent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gray$2d$matter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(content);
        // Parse the markdown content with Markdoc
        const ast = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$markdoc$2f$markdoc$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].parse(markdownContent);
        // Transform the AST
        const transformedContent = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$markdoc$2f$markdoc$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].transform(ast, this.config);
        // Render to HTML for SSR or static generation
        const html = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$markdoc$2f$markdoc$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].renderers.html(transformedContent);
        return {
            content: transformedContent,
            metadata: metadata,
            html
        };
    }
    renderToReact(content) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$markdoc$2f$markdoc$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].renderers.react(content, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"]);
    }
    addCustomTag(name, config) {
        this.config.tags[name] = config;
    }
    addCustomNode(name, config) {
        this.config.nodes[name] = config;
    }
}
// Singleton instance
let markdocService = null;
function getMarkdocService() {
    if (!markdocService) {
        markdocService = new MarkdocService();
    }
    return markdocService;
}
function generateTableOfContents(ast) {
    const headings = [];
    function walk(node) {
        if (node.type === 'heading') {
            const title = node.children?.map((child)=>child.type === 'text' ? child.attributes.content : '').join('').trim();
            if (title) {
                const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                headings.push({
                    title,
                    id,
                    level: node.attributes.level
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
}),
"[project]/src/app/api/documents/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "GET": ()=>GET,
    "POST": ()=>POST,
    "PUT": ()=>PUT
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$markdoc$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/markdoc.ts [app-route] (ecmascript)");
;
;
;
;
// Only allow in development and local environments
function isDevelopmentEnvironment() {
    return ("TURBOPACK compile-time value", "development") === 'development' || process.env.VERCEL_ENV === 'development' || !("TURBOPACK compile-time value", "development");
}
async function POST(request) {
    if (!isDevelopmentEnvironment()) //TURBOPACK unreachable
    ;
    try {
        const { fileName, content, frontmatter } = await request.json();
        if (!fileName || !content) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'fileName and content are required'
            }, {
                status: 400
            });
        }
        // Sanitize filename
        const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9\-_\/\.]/g, '');
        if (!sanitizedFileName.endsWith('.md')) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'File must have .md extension'
            }, {
                status: 400
            });
        }
        // Construct full document content with frontmatter
        let fullContent = '';
        if (frontmatter && Object.keys(frontmatter).length > 0) {
            fullContent += '---\n';
            for (const [key, value] of Object.entries(frontmatter)){
                if (Array.isArray(value)) {
                    fullContent += `${key}: [${value.map((v)=>`"${v}"`).join(', ')}]\n`;
                } else {
                    fullContent += `${key}: "${value}"\n`;
                }
            }
            fullContent += '---\n\n';
        }
        fullContent += content;
        // Validate content with Markdoc
        try {
            const markdocService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$markdoc$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMarkdocService"])();
            markdocService.parseDocument(fullContent);
        } catch (parseError) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid Markdoc content',
                details: parseError instanceof Error ? parseError.message : 'Unknown parse error'
            }, {
                status: 400
            });
        }
        // Ensure documents directory exists
        const documentsPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'src', 'documents');
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(documentsPath, sanitizedFileName);
        const fileDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(filePath);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(fileDir, {
            recursive: true
        });
        // Write file
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(filePath, fullContent, 'utf-8');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            fileName: sanitizedFileName,
            path: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].relative(documentsPath, filePath).replace(/\\/g, '/')
        });
    } catch (error) {
        console.error('Error creating document:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to create document',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    if (!isDevelopmentEnvironment()) //TURBOPACK unreachable
    ;
    try {
        const { fileName, content, frontmatter } = await request.json();
        if (!fileName || !content) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'fileName and content are required'
            }, {
                status: 400
            });
        }
        // Construct full document content with frontmatter
        let fullContent = '';
        if (frontmatter && Object.keys(frontmatter).length > 0) {
            fullContent += '---\n';
            for (const [key, value] of Object.entries(frontmatter)){
                if (Array.isArray(value)) {
                    fullContent += `${key}: [${value.map((v)=>`"${v}"`).join(', ')}]\n`;
                } else {
                    fullContent += `${key}: "${value}"\n`;
                }
            }
            fullContent += '---\n\n';
        }
        fullContent += content;
        // Validate content with Markdoc
        try {
            const markdocService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$markdoc$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMarkdocService"])();
            markdocService.parseDocument(fullContent);
        } catch (parseError) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid Markdoc content',
                details: parseError instanceof Error ? parseError.message : 'Unknown parse error'
            }, {
                status: 400
            });
        }
        const documentsPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'src', 'documents');
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(documentsPath, fileName);
        // Check if file exists
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].access(filePath);
        } catch  {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'File not found'
            }, {
                status: 404
            });
        }
        // Update file
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(filePath, fullContent, 'utf-8');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            fileName,
            path: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].relative(documentsPath, filePath).replace(/\\/g, '/')
        });
    } catch (error) {
        console.error('Error updating document:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to update document',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    if (!isDevelopmentEnvironment()) //TURBOPACK unreachable
    ;
    try {
        const { searchParams } = new URL(request.url);
        const fileName = searchParams.get('fileName');
        if (!fileName) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'fileName parameter is required'
            }, {
                status: 400
            });
        }
        const documentsPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'src', 'documents');
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(documentsPath, fileName);
        // Check if file exists
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].access(filePath);
        } catch  {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'File not found'
            }, {
                status: 404
            });
        }
        const content = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(filePath, 'utf-8');
        // Parse frontmatter and content
        const markdocService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$markdoc$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMarkdocService"])();
        const parsed = markdocService.parseDocument(content);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            fileName,
            content: content.replace(/^---[\s\S]*?---\n\n?/, ''),
            frontmatter: parsed.metadata,
            fullContent: content
        });
    } catch (error) {
        console.error('Error reading document:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to read document',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, {
            status: 500
        });
    }
}
}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__deddd410._.js.map