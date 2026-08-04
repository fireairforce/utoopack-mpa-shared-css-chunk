import { build } from "@utoo/pack";

const cssChunking = process.env.CSS_CHUNKING;

await build({
  config: {
    mode: "production",
    entry: [
      { name: "page-a", import: "./src/page-a.js" },
      { name: "page-b", import: "./src/page-b.js" },
    ],
    output: {
      path: "./dist",
      filename: "[name].[contenthash:8].js",
      chunkFilename: "[name].[contenthash:8].js",
      cssFilename: "[name].[contenthash:8].css",
      cssChunkFilename: "[name].[contenthash:8].css",
      clean: true,
    },
    stats: true,
    optimization: cssChunking ? { cssChunking } : undefined,
  },
});
