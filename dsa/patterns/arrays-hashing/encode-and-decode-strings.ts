/**
 * Problem: Encode and Decode Strings (LeetCode #271)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/string-encode-and-decode
 *
 * Statement:
 *   Design an algorithm to encode a list of strings to a single string.
 *   The encoded string is sent over a network and is decoded back to the
 *   original list of strings.
 *
 * Examples:
 *   Example 1:
 *     Input: strs = ["Hello", "World"]
 *     Output: ["Hello", "World"]
 *
 *   Example 2:
 *     Input: strs = [""]
 *     Output: [""]
 *
 * Constraints:
 *   - 0 <= strs.length < 100
 *   - 0 <= strs[i].length < 200
 *   - strs[i] contains any possible characters out of the 256 valid ASCII characters.
 *
 * Approach:
 *   <Key idea>
 *
 * Complexity:
 *   Time: O(...)
 *   Space: O(...)
 *
 * Edge cases:
 *   - Empty list []
 *   - Empty string [""]
 *   - Strings containing delimiters like "#" or numbers like "5#abc"
 */

import { describe, expect, it } from "bun:test";

export function encode(strs: string[]): string {
  let encodedString = "";
  for(let i = 0; i < strs.length; i++) {
    let currentString = strs[i]!;
    encodedString += currentString.length + "#" + currentString;
  }
  return encodedString;
}

export function decode(str: string): string[] {
  // TODO: implement
  console.log("Decoding string:", str);
  const decodedStrings: string[] = [];
  let i = 0;
  while(i < str.length) {
    // 1. Identify the length
    let lengthStr = "";
    while(str[i] !== "#") {
      lengthStr += str[i];
      i++;
    }
    const length = Number(lengthStr);
    // 2. # ke baad ki starting position identify karo
    i++;

    // 3. Word extract karo
    const word = str.slice(i, i+length);
    decodedStrings.push(word);

    i += length;

  }
  // 4. Result print karo
  return decodedStrings;
}

export function solve(strs: string[]): string[] {
  return decode(encode(strs));
}

describe("Encode and Decode Strings", () => {
  it("should encode and decode a list of strings correctly", () => {
    const input = ["Hello", "World", "This", "is", "a", "test", "string", "to", "encode", "and", "decode"];
    const encoded = encode(input);
    const decoded = decode(encoded);
    expect(decoded).toEqual(input);
  });
});
