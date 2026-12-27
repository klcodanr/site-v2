/// <reference path="../.sst/platform/config.d.ts" />;

import { api } from "./api";

export const site = new sst.aws.StaticSite("Site", {
  dev: {
    command: "pnpm run dev",
    url: "http://localhost:4321",
  },
  path: "packages/frontend/",
  build: {
    command: "pnpm run build",
    output: "dist",
  },
  assets: {
    textEncoding: "utf-8",
    fileOptions: [
      {
        files: "**",
        cacheControl: "max-age=0,no-cache,no-store,must-revalidate",
      },
      {
        files: [
          "**/*.css",
          "**/*.js",
          "**/*.png",
          "**/*.jpg",
          "**/*.svg",
          "**/*.gif",
          "**/*.webp",
          "**/*.woff",
          "**/*.mp4",
        ],
        cacheControl: "max-age=31536000,public,immutable",
      },
    ],
  },
  environment: {
    PUBLIC_API_URL: api.url,
  },
  errorPage: "404.html",
  domain:
    $app.stage === "prod"
      ? {
          name: "danklco.com",
          redirects: ["www.danklco.com"],
        }
      : undefined,
});
