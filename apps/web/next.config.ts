import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/motion", "@workspace/ui"],
}

export default nextConfig
