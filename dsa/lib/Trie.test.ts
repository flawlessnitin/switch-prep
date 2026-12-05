import { describe, expect, it } from "bun:test";
import { Trie } from "./Trie.ts";

describe("Trie", () => {
  it("inserts, searches, and checks prefixes", () => {
    const trie = new Trie();
    trie.insert("apple");
    trie.insert("app");

    expect(trie.search("apple")).toBe(true);
    expect(trie.search("app")).toBe(true);
    expect(trie.search("ap")).toBe(false);
    expect(trie.startsWith("ap")).toBe(true);
    expect(trie.startsWith("bat")).toBe(false);
  });

  it("handles empty string", () => {
    const trie = new Trie();
    expect(trie.search("")).toBe(false);
    expect(trie.startsWith("")).toBe(true);

    trie.insert("");
    expect(trie.search("")).toBe(true);
  });
});
