import React from 'react';

interface CalloutProps {
    type?: 'info' | 'warning' | 'error' | 'success';
    children: React.ReactNode;
}

export function Callout({ type = 'info', children }: CalloutProps) {
    const typeStyles = {
        info: 'bg-blue-50 border-blue-200 text-blue-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        success: 'bg-green-50 border-green-200 text-green-800',
    };

    const iconMap = {
        info: '📋',
        warning: '⚠️',
        error: '❌',
        success: '✅',
    };

    return (
        <div className={`p-4 rounded-lg border-l-4 my-4 ${typeStyles[type]}`}>
            <div className="flex items-start">
                <span className="mr-2 text-lg">{iconMap[type]}</span>
                <div className="flex-1">{children}</div>
            </div>
        </div>
    );
}

interface FigureProps {
    src: string;
    alt?: string;
    caption?: string;
}

export function Figure({ src, alt, caption }: FigureProps) {
    return (
        <figure className="my-6">
            <img
                src={src}
                alt={alt}
                className="w-full h-auto rounded-lg shadow-md"
            />
            {caption && (
                <figcaption className="mt-2 text-sm text-gray-600 text-center italic">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}

interface HeadingProps {
    level: number;
    id?: string;
    children: React.ReactNode;
}

export function Heading({ level, id, children }: HeadingProps) {
    const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
    const styles = {
        1: 'text-4xl font-bold text-gray-900 mb-6 mt-8',
        2: 'text-3xl font-semibold text-gray-900 mb-4 mt-6',
        3: 'text-2xl font-semibold text-gray-900 mb-3 mt-5',
        4: 'text-xl font-semibold text-gray-900 mb-2 mt-4',
        5: 'text-lg font-semibold text-gray-900 mb-2 mt-3',
        6: 'text-base font-semibold text-gray-900 mb-2 mt-3',
    };

    return (
        <Tag
            id={id}
            className={`${styles[level as keyof typeof styles]} scroll-mt-20`}
        >
            {id && (
                <a
                    href={`#${id}`}
                    className="opacity-0 hover:opacity-100 transition-opacity text-blue-500 mr-2"
                    aria-label="Link to this heading"
                >
                    #
                </a>
            )}
            {children}
        </Tag>
    );
}

interface LinkProps {
    href: string;
    title?: string;
    children: React.ReactNode;
}

export function Link({ href, title, children }: LinkProps) {
    const isExternal = href.startsWith('http');

    return (
        <a
            href={href}
            title={title}
            className="text-blue-600 hover:text-blue-800 underline"
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
        >
            {children}
            {isExternal && <span className="ml-1 text-xs">↗</span>}
        </a>
    );
}
