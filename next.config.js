/** @type {import('next').NextConfig} */
const isProd = process.env.VERCEL_ENV === 'production';

const nextConfig = {
    assetPrefix: isProd ? '/bombsweeper' : undefined,
    basePath: isProd ? '/bombsweeper' : undefined,
}

module.exports = nextConfig
