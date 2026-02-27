'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function Navigation() {
    const [showEditor, setShowEditor] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Check if we're in development mode client-side
        setShowEditor(
            process.env.NODE_ENV === 'development' || !process.env.NODE_ENV
        );
    }, []);

    return (
        <>
            <Link
                href="/docs"
                className={`${
                    pathname === '/docs'
                        ? 'text-blue-600 font-semibold'
                        : 'text-gray-600 hover:text-gray-900'
                }`}
            >
                All Docs
            </Link>
            {showEditor && (
                <Link
                    href="/editor"
                    className="text-green-600 hover:text-green-800 font-medium"
                >
                    📝 Create Doc
                </Link>
            )}
            <Link
                href="/search"
                className={`${
                    pathname === '/search'
                        ? 'text-blue-600 font-semibold'
                        : 'text-gray-600 hover:text-gray-900'
                }`}
            >
                🔍 Search
            </Link>
            {showEditor && (
                <Link
                    href="/media"
                    className="text-purple-600 hover:text-purple-800"
                >
                    📷 Media
                </Link>
            )}
        </>
    );
}
