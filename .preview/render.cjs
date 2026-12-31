const fs = require("fs");
const path = require("path");
const Module = require("module");
const ts = require("/Users/user/Humanist-Watch-Website/node_modules/typescript");

const ROOT = "/Users/user/Humanist-Watch-Website";

// TS/TSX require hook
for (const ext of [".ts", ".tsx"]) {
  require.extensions[ext] = function (mod, filename) {
    const source = fs.readFileSync(filename, "utf8");
    const out = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
      fileName: filename,
    });
    mod._compile(out.outputText, filename);
  };
}

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request === "next/link") return path.join(ROOT, ".preview/stub-link.js");
  if (request === "next/image") return path.join(ROOT, ".preview/stub-image.js");
  if (request === "next/navigation") return path.join(ROOT, ".preview/stub-nav.js");
  if (request === "@/app/components/counter") return path.join(ROOT, ".preview/stub-counter.js");
  if (request.startsWith("@/")) {
    const base = path.join(ROOT, request.slice(2));
    for (const cand of [base, base + ".tsx", base + ".ts", path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
    }
  }
  return origResolve.call(this, request, parent, isMain, options);
};

// stubs
fs.writeFileSync(path.join(ROOT, ".preview/stub-link.js"), `
const React = require("react");
module.exports = function Link({ href, children, ...rest }) {
  return React.createElement("a", { href: typeof href === "string" ? href : (href && href.pathname) || "#", ...rest }, children);
};
module.exports.default = module.exports;
`);
fs.writeFileSync(path.join(ROOT, ".preview/stub-nav.js"), `
module.exports = { usePathname: () => "/", useRouter: () => ({ push() {}, refresh() {} }), useSearchParams: () => new URLSearchParams() };
`);
fs.writeFileSync(path.join(ROOT, ".preview/stub-image.js"), `
const React = require("react");
function Image({ src, alt, fill, width, height, className, style, priority, sizes, ...rest }) {
  const finalSrc = typeof src === "string" ? src : (src && src.src) || "";
  const base = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style } : { width, height, ...style };
  return React.createElement("img", { src: finalSrc, alt: alt || "", className, style: base });
}
module.exports = Image;
module.exports.default = Image;
`);
fs.writeFileSync(path.join(ROOT, ".preview/stub-counter.js"), `
const React = require("react");
function Counter({ value, prefix = "", suffix = "", className = "" }) {
  return React.createElement("span", { className: "tabular-nums " + className }, prefix + Number(value).toLocaleString("en-US") + suffix);
}
module.exports = Counter;
module.exports.default = Counter;
`);

const React = require("react");
const { renderToString } = require("react-dom/server");
const Home = require(path.join(ROOT, "app/page.tsx")).default;
const LayoutContent = require(path.join(ROOT, "app/layout-content.tsx")).default;
const html = renderToString(React.createElement(LayoutContent, null, React.createElement(Home)));
const css = fs.readFileSync("/tmp/huwasal-out.css", "utf8");
const overrides = `
[style*="opacity:"]{opacity:1!important;} [style*="transform:"]{transform:none!important;}
`;
fs.writeFileSync(path.join(ROOT, ".preview/out.css"), css + overrides);
fs.writeFileSync(
  path.join(ROOT, ".preview/out.html"),
  `<!doctype html><html lang="en" class="h-full antialiased"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>HUWASAL Preview</title><link rel="stylesheet" href="/preview.css"/></head><body class="flex min-h-full flex-col"><div id="root">${html}</div></body></html>`
);
console.log("Rendered", html.length, "chars");
