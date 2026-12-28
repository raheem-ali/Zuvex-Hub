import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/about-community", destination: "/research-community", permanent: false }];
  },
};

export default nextConfig;
