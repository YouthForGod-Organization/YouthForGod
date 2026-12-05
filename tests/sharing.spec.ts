// Link preview crawlers must receive metadata and image assets without running React.
import { expect, test } from "@playwright/test";

test("sharing preview exposes static metadata and correctly sized PNG assets", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  const title = "Live as Light";
  const description = "May 28–29, 2027 · Citrus Heights, CA";
  const image = "https://youth4god.org/share-logo-2027.png";
  for (const [attribute, name, value] of [
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:type", "website"],
    ["property", "og:url", "https://youth4god.org/"],
    ["property", "og:site_name", "Youth for God"],
    ["property", "og:image", image],
    ["property", "og:image:type", "image/png"],
    ["property", "og:image:width", "1024"],
    ["property", "og:image:height", "1024"],
    ["property", "og:image:alt", "Youth for God logo in brown on a cream background"],
    ["name", "twitter:card", "summary"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
    ["name", "twitter:image", image],
  ]) {
    const tag = html.match(new RegExp(`<meta\\b[^>]*${attribute}="${name}"[^>]*>`))?.[0];
    expect(tag, name).toContain(`content="${value}"`);
  }
  expect(html).toMatch(/<link[^>]*rel="apple-touch-icon"[^>]*href="\/apple-touch-icon-2027.png"/);
  expect(html).toMatch(/<link[^>]*rel="icon"[^>]*href="\/favicon-2027.png"/);
  expect(html).not.toContain("faviconBlack.png");
  expect(html).not.toContain("faviconWhite.png");

  for (const [path, size] of [
    ["/share-logo-2027.png", 1024],
    ["/apple-touch-icon-2027.png", 180],
    ["/favicon-2027.png", 32],
  ] as const) {
    const asset = await request.get(path);
    expect(asset.ok(), path).toBe(true);
    expect(asset.headers()["content-type"]).toContain("image/png");
    const png = await asset.body();
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect(png.readUInt32BE(16), `${path} width`).toBe(size);
    expect(png.readUInt32BE(20), `${path} height`).toBe(size);
    expect(png[25], `${path} uses opaque RGB color`).toBe(2);
  }
});
