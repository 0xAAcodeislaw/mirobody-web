/**
 * The file frame keeps a white backing behind PDFs and text files. A text
 * file's document follows the system scheme, so in dark mode it has white
 * text on a transparent canvas; while the frame inherited the page's dark
 * scheme that canvas stayed transparent over the white, and a Markdown
 * preview was blank (mirobody#394). A light frame no longer matches the
 * document's dark scheme, so Chrome and Safari paint the document's own dark
 * canvas instead. The frame must stay light whenever it paints white.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const scss = readFileSync(new URL("./index.module.scss", import.meta.url), "utf8");

function rule(selector) {
  const match = scss.match(new RegExp(`^\\${selector} \\{([^}]*)\\}`, "m"));
  if (!match) throw new Error(`no ${selector} rule`);
  return match[1].replace(/\/\*[\s\S]*?\*\//g, "");
}

describe("FileViewOverlay frame", () => {
  it("declares a light scheme for its white background", () => {
    const frame = rule(".frame");
    expect(frame).toMatch(/background-color:\s*#fff\b/);
    expect(frame).toMatch(/color-scheme:\s*light\b/);
  });
});
