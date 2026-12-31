
const React = require("react");
function Counter({ value, prefix = "", suffix = "", className = "" }) {
  return React.createElement("span", { className: "tabular-nums " + className }, prefix + Number(value).toLocaleString("en-US") + suffix);
}
module.exports = Counter;
module.exports.default = Counter;
