import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep Turbopack scoped to this application when parent folders contain lockfiles.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
