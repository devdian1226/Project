// Tambah slug di sini untuk membuat halaman statis baru: /toolku, /apku, dst.
// Semua halaman putih polos berisi tautan ke devdian.pages.dev (tanpa redirect).
export const DEVDIAN_URL = "https://devdian.pages.dev";

export const tools = [{ slug: "toolku" }, { slug: "apku" }, { slug: "webku" }];

export function getTool(slug) {
  return tools.find((tool) => tool.slug === slug);
}
