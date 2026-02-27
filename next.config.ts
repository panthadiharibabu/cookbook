import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdoc', 'mdx'],
    webpack: (config: any) => {
        config.module.rules.push({
            test: /\.md$/,
            use: 'raw-loader',
        });
        return config;
    },
    // Ensure documents folder is available at runtime
    outputFileTracingIncludes: {
        '/': ['./src/documents/**/*', './public/documents/**/*'],
    },
};

export default nextConfig;
