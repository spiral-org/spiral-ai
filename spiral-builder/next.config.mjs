/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["lucide-react"],
  output: "export",
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
