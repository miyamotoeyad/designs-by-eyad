import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const clientDirectory = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../dist/client",
);
const homepage = await readFile(join(clientDirectory, "index.html"), "utf8");
const imageTags = [...homepage.matchAll(/<img\b[^>]*>/g)].map(
  ([tag]) => tag,
);

function getAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match?.[1] ?? null;
}

test("homepage images reserve their layout dimensions", () => {
  const missingDimensions = imageTags.filter(
    (tag) => !getAttribute(tag, "width") || !getAttribute(tag, "height"),
  );

  assert.deepEqual(missingDimensions, []);
});

test("homepage local image payload stays below 320 KiB", async () => {
  const sources = [
    ...new Set(
      imageTags
        .map((tag) => getAttribute(tag, "src"))
        .filter((src) => src?.startsWith("/")),
    ),
  ];

  const imagePaths = sources.map((src) => {
    const imagePath = resolve(clientDirectory, `.${decodeURIComponent(src)}`);
    const pathFromBuild = relative(clientDirectory, imagePath);

    assert.ok(
      pathFromBuild && !pathFromBuild.startsWith(`..${sep}`),
      `Image path escapes the build output: ${src}`,
    );

    return imagePath;
  });

  const imageSizes = await Promise.all(
    imagePaths.map(async (imagePath) => (await stat(imagePath)).size),
  );
  const totalBytes = imageSizes.reduce((sum, size) => sum + size, 0);

  assert.ok(
    totalBytes <= 320 * 1024,
    `Homepage local images total ${totalBytes} bytes (budget: 327680 bytes).`,
  );
});

test("below-the-fold homepage previews load lazily", () => {
  const previews = imageTags.filter((tag) =>
    /\/(?:artwork-grid|coding|design)\./.test(getAttribute(tag, "src") ?? ""),
  );

  assert.equal(previews.length, 3);
  assert.ok(
    previews.every((tag) => getAttribute(tag, "loading") === "lazy"),
  );
});

test("critical homepage fonts are preloaded", () => {
  for (const font of ["/Fonts/Regular.woff2", "/Fonts/Bold.woff2"]) {
    assert.match(
      homepage,
      new RegExp(
        `<link\\b(?=[^>]*\\brel="preload")(?=[^>]*\\bhref="${font.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}")(?=[^>]*\\bas="font")`,
      ),
      `Expected a preload for ${font}.`,
    );
  }
});
