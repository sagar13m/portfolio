import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../dist-ssr/entry-server.js");

const file = new URL("../dist/index.html", import.meta.url);
const marker = "<!--app-html-->";

const template = await readFile(file, "utf8");

if (!template.includes(marker)) {
  throw new Error(`Missing ${marker} in index.html`);
}

let html = template.replace(marker, () => render());

const site = process.env.SITE_URL?.replace(/\/?$/, "/");

if (site) {
  html = html
    .replaceAll(
      /content="(?:\.\/|\/portfolio\/)og\.png"/g,
      `content="${site}og.png"`
    )
    .replace(
      "</head>",
      `<meta property="og:url" content="${site}" /></head>`
    );
}

await writeFile(file, html);

await rm(new URL("../dist-ssr", import.meta.url), {
  recursive: true,
});

console.log("Pre-rendered dist/index.html");