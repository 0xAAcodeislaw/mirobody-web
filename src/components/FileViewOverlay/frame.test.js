/**
 * The file frame keeps a white backing behind PDFs and text files. A text
 * file's document is transparent and takes its text colour from the colour
 * scheme it inherits, so in dark mode the white frame showed white text: a
 * Markdown preview was blank (mirobody#394). The frame has to declare its
 * white surface light whenever it paints one.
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
