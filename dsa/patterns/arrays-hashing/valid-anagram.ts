/**
 * Problem: Valid Anagram (LeetCode #242)
 * Pattern: arrays-hashing
 * Difficulty: Easy
 *
 * Statement:
 *   Given two strings `s` and `t`, return true if `t` is an anagram of `s`,
 *   and false otherwise.
 *   Constraints: 1 <= s.length, t.length <= 5 * 10^4 (lowercase English letters;
 *   Map approach also handles general Unicode characters).
 *
 * Approach:
 *   - Brute / Sorting: sort both strings and compare -> O(n log n) time, O(n) space
 *   - Optimal: early length check, then count character frequencies of `s` in a Map
 *     and decrement while scanning `t`. If any char is missing or count hits 0, return false.
 *
 * Complexity:
 *   Time: O(n)
 *   Space: O(k) where k is unique chars (O(1) for fixed 26 lowercase letters)
 *
 * Edge cases:
 *   - Different lengths -> false immediately
 *   - Empty strings -> true
 *   - Same characters with different frequencies (e.g. "aacc" vs "ccac") -> false
 */

import { describe, expect, it } from "bun:test";

export function solve(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }

  const counts = new Map<string, number>();

  // Step 1: Count how many times each letter appears in s
  for (const ch of s) {
    const existingCount = counts.get(ch);
    if (existingCount === undefined) {
      counts.set(ch, 1);
    } else {
      counts.set(ch, existingCount + 1);
    }
  }

  // Step 2: Match each letter of t against the counts from s
  for (const ch of t) {
    const existingCount = counts.get(ch);
    if (existingCount === undefined || existingCount === 0) {
      return false;
    }
    counts.set(ch, existingCount - 1);
  }

  return true;
}

describe("Valid Anagram", () => {
  it("returns true for valid anagrams", () => {
    expect(solve("racecar", "carrace")).toBeTrue();
    expect(solve("anagram", "nagaram")).toBeTrue();
  });

  it("returns false for non-anagrams", () => {
    expect(solve("rat", "car")).toBeFalse();
  });

  it("returns false when lengths differ", () => {
    expect(solve("ab", "a")).toBeFalse();
  });

  it("returns false when characters match but frequencies differ", () => {
    expect(solve("aacc", "ccac")).toBeFalse();
  });

  it("handles empty strings", () => {
    expect(solve("", "")).toBeTrue();
  });
});
