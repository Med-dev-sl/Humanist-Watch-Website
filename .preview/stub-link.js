
const React = require("react");
module.exports = function Link({ href, children, ...rest }) {
  return React.createElement("a", { href: typeof href === "string" ? href : (href && href.pathname) || "#", ...rest }, children);
};
module.exports.default = module.exports;
