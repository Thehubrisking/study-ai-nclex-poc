/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  reactStrictMode: false,
  staticPageGenerationTimeout: 180,
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
