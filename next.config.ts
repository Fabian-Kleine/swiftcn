import type { NextConfig } from "next";

// The showcase and the registry JSON are a static site. On GitHub Pages it lives under
// /swiftcn, so the Pages workflow sets BASE_PATH=/swiftcn.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
