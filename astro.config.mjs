// A static site: every page is written to dist/ at build time and nothing runs on a server.
// A plain object, loading no package: the deploy step `served` reads the address from here inside a release that
// holds none.
// English stands at the root, Korean under /ko/, Japanese under /ja/ and Simplified Chinese under /zh/.
/** @type {import("astro").AstroUserConfig} */
export default {
  site: "https://bmo.ahas.io",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  compressHTML: true,
  // The guidebook's code blocks take the site's own colours in either scheme rather than one highlighter theme.
  markdown: { syntaxHighlight: false },
};
