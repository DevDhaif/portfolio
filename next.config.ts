import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'wwocsjwfwdlmdibslxya.supabase.co',
                port: '',
                pathname: '/storage/v1/object/public/**',
            },
        ],
    },
    async redirects() {
        return [
            { source: '/pro', destination: '/', permanent: true },
            { source: '/pro/ar', destination: '/ar', permanent: true },
            { source: '/note', destination: '/', permanent: true },
            { source: '/note/ar', destination: '/ar', permanent: true },
        ];
    },
    async rewrites() {
        return [
            {
                source: '/google1234.html',
                destination: '/google1234.html',
            },
        ];
    },
};

export default nextConfig;
