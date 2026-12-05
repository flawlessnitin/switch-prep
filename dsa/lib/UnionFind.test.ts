import { describe, expect, it } from "bun:test";
import { UnionFind } from "./UnionFind.ts";

describe("UnionFind", () => {
  it("tracks components and connectivity", () => {
    const uf = new UnionFind(5);
    expect(uf.count).toBe(5);
    expect(uf.connected(0, 1)).toBe(false);

    expect(uf.union(0, 1)).toBe(true);
    expect(uf.union(1, 2)).toBe(true);
    expect(uf.union(0, 2)).toBe(false);

    expect(uf.connected(0, 2)).toBe(true);
    expect(uf.connected(0, 3)).toBe(false);
    expect(uf.count).toBe(3);
  });

  it("throws on negative size", () => {
    expect(() => new UnionFind(-1)).toThrow(RangeError);
  });
});
