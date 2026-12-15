// Kiểm tra nhanh bản web Đấu Trường Quả Cầu Anime: mã JS trong trang biên dịch được, manifest hợp lệ, trang gốc chuyển hướng đúng.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pub = "apps/game-client/public/";
const read = (f: string) => readFileSync(pub + f, "utf8");
const inlineScripts = (html: string) => [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);

describe("Đấu Trường Quả Cầu Anime – bản web", () => {
  for (const page of ["dau-truong/index.html", "dau-truong/admin.html"]) {
    it(`${page}: mã JavaScript không lỗi cú pháp`, () => {
      const scripts = inlineScripts(read(page));
      expect(scripts.length).toBeGreaterThan(0);
      for (const s of scripts) expect(() => new Function(s)).not.toThrow();
    });
  }
  it("manifest hợp lệ, có biểu tượng", () => {
    const m = JSON.parse(read("dau-truong/manifest.webmanifest"));
    expect(m.icons.length).toBeGreaterThan(0);
    for (const i of m.icons) expect(() => readFileSync(pub + "dau-truong/" + i.src.replace(/^\.\//, ""))).not.toThrow();
  });
  it("trang gốc là trang chọn game: có link /dau-truong/, /cong-hung-dong/ và /vuon-que/", () => {
    const h = read("index.html");
    expect(h).toContain('href="./dau-truong/"');
    expect(h).toContain('href="./cong-hung-dong/"');
    expect(h).toContain('href="./vuon-que/"');
  });
  it("trang game có 2 chế độ chính: Đấu Trường và Đại Chiến Pha Lê", () => {
    const h = read("dau-truong/index.html");
    expect(h).toContain("Đấu Trường Quả Cầu Anime");
    expect(h).toContain("Đại Chiến Pha Lê");
  });
});
