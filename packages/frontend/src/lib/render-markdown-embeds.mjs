import { URL } from "node:url";

const embedTag = "markdown-component-embed";
const embedPath = /^\/embeds\/([A-Z][A-Za-z0-9_]*)\.astro$/;

function textContent(node) {
  if (node.type === "text") return node.value;
  return (node.children ?? []).map(textContent).join("");
}

function transformParagraphs(parent) {
  if (!Array.isArray(parent.children)) return;

  parent.children = parent.children.map((node) => {
    if (
      node.type === "element" &&
      node.tagName === "p" &&
      parent.type === "root" &&
      node.children?.length === 1 &&
      node.children[0].tagName === "a"
    ) {
      const link = node.children[0];
      const href = link.properties?.href;
      if (typeof href === "string") {
        const url = new URL(href, "https://example.invalid");
        const match = embedPath.exec(url.pathname);
        if (match && !url.hash) {
          return {
            type: "element",
            tagName: embedTag,
            properties: {
              dataComponent: match[1],
              dataQuery: encodeURIComponent(url.search),
              dataLabel: encodeURIComponent(textContent(link).trim()),
            },
            children: [],
          };
        }
      }
    }

    transformParagraphs(node);
    return node;
  });
}

export default function renderMarkdownEmbeds() {
  return transformParagraphs;
}
