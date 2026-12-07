/**
 * Problem: Group Anagrams (LeetCode #49)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/anagram-group/question?list=neetcode150
 *
 * Statement:
 *   Given an array of strings `strs`, group all anagrams together into sublists.
 *   You may return the output in any order.
 *
 *   An anagram is a string that contains the exact same characters as another
 *   string, but the order of the characters can be different.
 *
 * Examples:
 *   Example 1:
 *     Input: strs = ["act", "pots", "tops", "cat", "stop", "hat"]
 *     Output: [["hat"], ["act", "cat"], ["stop", "pots", "tops"]]
 *
 *   Example 2:
 *     Input: strs = ["x"]
 *     Output: [["x"]]
 *
 *   Example 3:
 *     Input: strs = [""]
 *     Output: [[""]]
 *
 * Constraints:
 *   - 1 <= strs.length <= 10,000
 *   - 0 <= strs[i].length <= 100
 *   - strs[i] is made up of lowercase English letters.
 *
 * Approach:
 *   Secret Code (Sorting): Sort every word's letters alphabetically to make a
 *   "secret code" (e.g., "eat" and "tea" both become "aet"). Use a Map where
 *   key = secret code and value = list of matching words.
 *
 * Complexity:
 *   Time: O(n * k log k) where n = number of words, k = max word length
 *   Space: O(n * k) to store all words in the Map
 *
 * Edge cases:
 *   - Empty string(s) like [""]
 *   - Single element like ["x"]
 *   - Duplicate strings (e.g. ["eat", "eat"])
 */

import { describe, expect, it } from "bun:test";

export function solve(strs: string[]): string[][] {
  // 1. Ek table (Map) banao:
  //    Left side (Key)   = word ke letters A-Z order me (jaise "aet")
  //    Right side (Value) = un words ki list jo isse bante hain (jaise ["eat", "tea"])
  const groups = new Map<string, string[]>();

  // 2. Array ke har word ko ek-ek karke dekho
  for (let i = 0; i < strs.length; i++) {
    const word = strs[i]!;

    // Word ke letters ko alag-alag karo, A-Z sort karo, aur wapas jodo
    // Example: "eat" -> ["e", "a", "t"] -> ["a", "e", "t"] -> "aet"
    const letters = word.split("");
    letters.sort();
    const sortedWord = letters.join("");

    // Check karo ki kya yeh sortedWord table me pehle se hai
    if (groups.has(sortedWord)) {
      // Agar pehle se hai, toh uski list nikalo aur naya word usme daal do
      const list = groups.get(sortedWord)!;
      list.push(word);
    } else {
      // Agar pehli baar aaya hai, toh is word ki ek nayi list bana kar table me rakh do
      groups.set(sortedWord, [word]);
    }
  }

  // 3. Table me jitni bhi lists bani hain, unhe ek final array me daal kar return karo
  const result: string[][] = [];
  for (const list of groups.values()) {
    result.push(list);
  }

  return result;
}

function normalize(groups: string[][]): string[][] {
  const sortedGroups = groups.map((group) => [...group].sort());
  sortedGroups.sort((a, b) => a.join(",").localeCompare(b.join(",")));
  return sortedGroups;
}

describe("Group Anagrams", () => {
  it("groups anagrams from Example 1", () => {
    const input = ["act", "pots", "tops", "cat", "stop", "hat"];
    const expected = [["hat"], ["act", "cat"], ["stop", "pots", "tops"]];
    expect(normalize(solve(input))).toEqual(normalize(expected));
  });

  it("handles single word (Example 2)", () => {
    expect(solve(["x"])).toEqual([["x"]]);
  });

  it("handles empty string (Example 3)", () => {
    expect(solve([""])).toEqual([[""]]);
  });

  it("handles duplicate words", () => {
    expect(solve(["eat", "eat", "tea"])).toEqual([["eat", "eat", "tea"]]);
  });
});
