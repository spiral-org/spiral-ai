/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["lucide-react"],
  output: process.env.OUTPUT === "export" ? "export" : undefined,
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
