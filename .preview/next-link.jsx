import React from "react";
export default function Link({ href, children, ...rest }) {
  const url = typeof href === "string" ? href : (href && href.pathname) || "#";
  return <a href={url} {...rest}>{children}</a>;
}
