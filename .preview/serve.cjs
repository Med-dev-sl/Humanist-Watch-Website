const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = "/Users/user/Humanist-Watch-Website";
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ttf": "font/ttf" };
http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  let file;
  if (urlPath === "/" || urlPath === "/index.html") file = path.join(ROOT, ".preview/out.html");
  else if (urlPath === "/preview.css") file = path.join(ROOT, ".preview/out.css");
  else file = path.join(ROOT, "public", urlPath);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end("not found: " + urlPath); return;
  }
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(4173, () => console.log("preview on 4173"));
