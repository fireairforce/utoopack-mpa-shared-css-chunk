import { readFile } from "node:fs/promises";

const stats = JSON.parse(
  await readFile(new URL("./dist/stats.json", import.meta.url), "utf8"),
);
const pageBAssets = stats.entrypoints["page-b"].assets.map(
  (asset) => asset.name,
);
const pageBCssAssets = pageBAssets.filter((asset) => asset.endsWith(".css"));
const pageBCss = (
  await Promise.all(
    pageBCssAssets.map((asset) =>
      readFile(new URL(`./dist/${asset}`, import.meta.url), "utf8"),
    ),
  )
).join("\n");

console.log("page-b CSS assets:", pageBCssAssets);

if (pageBCss.includes("--page-a-only-marker")) {
  console.error(
    "BUG REPRODUCED: page-b includes CSS imported only by page-a.",
  );
  process.exitCode = 1;
} else {
  console.log("BUG NOT REPRODUCED: page-b CSS is isolated from page-a.");
}
