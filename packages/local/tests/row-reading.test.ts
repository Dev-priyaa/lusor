import { describe, expect, test } from "bun:test";
import { rowReading, sameReading } from "../src/row-reading.js";

describe("rowReading", () => {
  test("keeps identical non-Latin rows readable", () => {
    for (const texts of [["카카오톡"], ["日本語"], ["Москва"], ["नमस्ते"]]) {
      expect(rowReading(texts).words.length).toBeGreaterThan(0);
      expect(sameReading(rowReading(texts), rowReading(texts))).toBe(true);
    }
  });

  test("still tells different non-Latin rows apart", () => {
    expect(sameReading(rowReading(["카카오톡"]), rowReading(["네이버"]))).toBe(false);
  });
});
