import React from "react";
import Image from "next/image";
import { cmsAssetUrl, type LexicalNode } from "./cms";

// Minimal, dependency-free renderer for Payload's Lexical JSON — covers the
// default editor toolbar (paragraphs, headings, lists, links, bold/italic/
// underline/strikethrough/code, line breaks). No need to pull the full
// @payloadcms/richtext-lexical package into this frontend for that.

const TEXT_FORMAT = {
  bold: 1,
  italic: 2,
  strikethrough: 4,
  underline: 8,
  code: 16,
};

function hasFormat(format: number | string | undefined, flag: number) {
  return typeof format === "number" && (format & flag) === flag;
}

function renderTextNode(node: LexicalNode, key: number): React.ReactNode {
  let content: React.ReactNode = node.text ?? "";
  const format = node.format;

  if (hasFormat(format, TEXT_FORMAT.code)) content = <code key={key}>{content}</code>;
  if (hasFormat(format, TEXT_FORMAT.strikethrough)) content = <s>{content}</s>;
  if (hasFormat(format, TEXT_FORMAT.underline)) content = <u>{content}</u>;
  if (hasFormat(format, TEXT_FORMAT.italic)) content = <em>{content}</em>;
  if (hasFormat(format, TEXT_FORMAT.bold)) content = <strong>{content}</strong>;

  return <React.Fragment key={key}>{content}</React.Fragment>;
}

function renderChildren(nodes: LexicalNode[] | undefined): React.ReactNode {
  if (!nodes) return null;
  return nodes.map((node, i) => renderNode(node, i));
}

function renderNode(node: LexicalNode, key: number): React.ReactNode {
  switch (node.type) {
    case "text":
      return renderTextNode(node, key);
    case "linebreak":
      return <br key={key} />;
    case "paragraph":
      return <p key={key}>{renderChildren(node.children)}</p>;
    case "heading": {
      const tagName = node.tag || "h2";
      return React.createElement(tagName, { key }, renderChildren(node.children));
    }
    case "list": {
      const ListTag = node.listType === "number" ? "ol" : "ul";
      return <ListTag key={key}>{renderChildren(node.children)}</ListTag>;
    }
    case "listitem":
      return <li key={key}>{renderChildren(node.children)}</li>;
    case "quote":
      return <blockquote key={key}>{renderChildren(node.children)}</blockquote>;
    case "link": {
      const href = node.fields?.url || "#";
      const newTab = node.fields?.newTab;
      return (
        <a
          key={key}
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
        >
          {renderChildren(node.children)}
        </a>
      );
    }
    case "table":
      return (
        <div key={key} style={{ overflowX: "auto", margin: "10px 0 24px" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.95em",
            }}
          >
            <tbody>{renderChildren(node.children)}</tbody>
          </table>
        </div>
      );
    case "tablerow":
      return <tr key={key}>{renderChildren(node.children)}</tr>;
    case "tablecell": {
      const isHeader = typeof node.headerState === "number" && node.headerState > 0;
      const Tag = isHeader ? "th" : "td";
      // Cell contents are almost always a single paragraph node — unwrap it so the
      // default <p> margin doesn't add stray space inside the cell. A cell with
      // multiple paragraphs still renders each one, just without that wrapper.
      const cellChildren = node.children ?? [];
      const content =
        cellChildren.length === 1 && cellChildren[0].type === "paragraph"
          ? renderChildren(cellChildren[0].children)
          : renderChildren(cellChildren);
      return (
        <Tag
          key={key}
          colSpan={typeof node.colSpan === "number" ? node.colSpan : undefined}
          rowSpan={typeof node.rowSpan === "number" ? node.rowSpan : undefined}
          style={{
            border: "1px solid var(--border)",
            padding: "8px 12px",
            textAlign: isHeader ? "left" : undefined,
            fontWeight: isHeader ? 700 : undefined,
            background: isHeader ? "var(--surface2)" : undefined,
            verticalAlign: "top",
          }}
        >
          {content}
        </Tag>
      );
    }
    case "upload": {
      const media = typeof node.value === "object" ? node.value : null;
      if (!media?.url) return null;
      const src = cmsAssetUrl(media.url);
      if (!src) return null;
      if (media.mimeType?.startsWith("video/")) {
        return <video key={key} src={src} controls style={{ width: "100%", borderRadius: 14, margin: "10px 0 24px" }} />;
      }
      return (
        <Image
          key={key}
          src={src}
          alt={media.alt || ""}
          width={media.width || 1200}
          height={media.height || 675}
          style={{ width: "100%", height: "auto" }}
        />
      );
    }
    default:
      return node.children ? (
        <React.Fragment key={key}>{renderChildren(node.children)}</React.Fragment>
      ) : null;
  }
}

export function RenderLexical({ root }: { root: LexicalNode }) {
  return <>{renderChildren(root.children)}</>;
}
