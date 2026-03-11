/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'mdx'],
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false };
    return config;
  },
  // Allow importing Carbon SCSS
  sassOptions: {
    includePaths: ['./node_modules'],
  },
};

export default nextConfig;
