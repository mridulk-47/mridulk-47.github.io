import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages / any static host.
  output: "export",
  // Required when serving from a subpath (GitHub Pages project sites).
  // Set NEXT_PUBLIC_BASE_PATH to "/<repo-name>" in the deploy workflow,
  // or leave empty for a custom domain at the root.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
