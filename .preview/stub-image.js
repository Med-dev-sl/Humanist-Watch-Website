
const React = require("react");
function Image({ src, alt, fill, width, height, className, style, priority, sizes, ...rest }) {
  const finalSrc = typeof src === "string" ? src : (src && src.src) || "";
  const base = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style } : { width, height, ...style };
  return React.createElement("img", { src: finalSrc, alt: alt || "", className, style: base });
}
module.exports = Image;
module.exports.default = Image;
