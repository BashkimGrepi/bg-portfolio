import { describe, expect, it } from "vitest";

import { getActiveIndex } from "@/features/home/utils/carousel";

describe("Carousel active index", () => {
  const snapPoints = [0, 300, 600];

  it("returns the first position", () => {
    expect(getActiveIndex(0, snapPoints)).toBe(0);
  });

  it("returns the nearest position", () => {
    expect(getActiveIndex(280, snapPoints)).toBe(1);
    expect(getActiveIndex(470, snapPoints)).toBe(2);
  });

  it("returns the final position", () => {
    expect(getActiveIndex(600, snapPoints)).toBe(2);
  });

  it("handles an empty collection", () => {
    expect(getActiveIndex(0, [])).toBe(0);
  });
});
