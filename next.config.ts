import type { NextConfig } from "next";

const publishPages = process.env.GITHUB_PAGES === "1";
const basePath = publishPages ? "/return2monke" : "";

const nextConfig: NextConfig = publishPages
  ? {
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
      basePath,
      assetPrefix: basePath || undefined,
      env: {
        NEXT_PUBLIC_BASE_PATH: basePath,
      },
    }
  : {};

export default nextConfig;
