import { readFile, writeFile } from "node:fs/promises";

const statsUrl = new URL("./dist/stats.json", import.meta.url);
const stats = JSON.parse(await readFile(statsUrl, "utf8"));

for (const entryName of ["page-a", "page-b"]) {
  const assets = stats.entrypoints[entryName].assets.map((asset) => asset.name);
  const styles = assets
    .filter((asset) => asset.endsWith(".css"))
    .map((asset) => `    <link rel="stylesheet" href="./${asset}">`)
    .join("\n");
  const scripts = assets
    .filter((asset) => asset.endsWith(".js"))
    .map((asset) => `    <script defer src="./${asset}"></script>`)
    .join("\n");
  const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Utoopack CSS entry leak - ${entryName}</title>
${styles}
  </head>
  <body>
    <p>Loading ${entryName}…</p>
${scripts}
  </body>
</html>
`;

  await writeFile(new URL(`./dist/${entryName}.html`, import.meta.url), html);
}

console.log("Generated dist/page-a.html and dist/page-b.html");
