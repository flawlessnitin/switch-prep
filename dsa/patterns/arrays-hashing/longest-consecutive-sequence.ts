/**
 * Problem: Longest Consecutive Sequence (LeetCode #128)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/longest-consecutive-sequence
 *
 * Statement:
 *   Given an array of integers `nums`, return the length of the longest
 *   consecutive sequence of elements that can be formed.
 *
 *   A consecutive sequence is a sequence of elements in which each element is
 *   exactly 1 greater than the previous element. The elements do not have to be
 *   consecutive in the original array.
 *
 *   You must write an algorithm that runs in O(n) time.
 *
 * Examples:
 *   Example 1:
 *     Input: nums = [2, 20, 4, 10, 3, 4, 5]
 *     Output: 4
 *     Explanation: The longest consecutive sequence is [2, 3, 4, 5].
 *
 *   Example 2:
 *     Input: nums = [0, 3, 2, 5, 4, 6, 1, 1]
 *     Output: 7
 *
 * Constraints:
 *   - 0 <= nums.length <= 10^5
 *   - -10^9 <= nums[i] <= 10^9
 *
 * Approach:
 *   Optimal (Hash Set):
 *   1. Put all numbers in a `Set` so checking if a number exists takes O(1) time.
 *   2. For each unique number `num` in the Set, check if `num - 1` exists:
 *      - If `num - 1` exists, `num` is in the middle of a sequence, so skip it.
 *      - If `num - 1` does NOT exist, `num` is the START of a new sequence!
 *        Keep checking `num + 1`, `num + 2`, ... to count its length.
 *   3. Track the maximum sequence length found.
 *
 * Complexity:
 *   Time: O(n) — each number is visited at most twice (once in outer loop, once in while)
 *   Space: O(n) — for storing numbers in the Set
 *
 * Edge cases:
 *   - Empty array [] -> 0
 *   - Single element [5] -> 1
 *   - Duplicate elements (e.g. [0, 3, 2, 5, 4, 6, 1, 1])
 *   - Negative numbers (e.g. [-2, -1, 0, 1])
 */

import { describe, expect, it } from "bun:test";

export function solve(nums: number[]): number {
  if (nums.length === 0) {
    return 0;
  }

  // Step 1: Saare numbers ko ek Set me daal do taaki koi bhi number
  // turant O(1) me check ho sake aur duplicates apne aap hat jayein.
  const numSet = new Set<number>();
  for (let i = 0; i < nums.length; i++) {
    numSet.add(nums[i]!);
  }

  let maxLength = 0;

  // Step 2: Set ke har unique number ko dekho
  for (const num of numSet) {
    // Check karo: kya `num - 1` Set me hai?
    // Agar `num - 1` nahi hai, toh matlab `num` ek nayi sequence ka START hai!
    if (!numSet.has(num - 1)) {
      let currentNum = num;
      let currentLength = 1;

      // Jab tak agla number (`currentNum + 1`) Set me milta jaye, aage badho
      while (numSet.has(currentNum + 1)) {
        currentNum = currentNum + 1;
        currentLength = currentLength + 1;
      }

      // Sabse badi length save karte raho
      if (currentLength > maxLength) {
        maxLength = currentLength;
      }
    }
  }

  return maxLength;
}

describe("Longest Consecutive Sequence", () => {
  it("handles empty array", () => {
    expect(solve([])).toBe(0);
  });

  it("handles single element", () => {
    expect(solve([5])).toBe(1);
  });

  it("handles Example 1", () => {
    expect(solve([2, 20, 4, 10, 3, 4, 5])).toBe(4);
  });

  it("handles Example 2 with duplicates", () => {
    expect(solve([0, 3, 2, 5, 4, 6, 1, 1])).toBe(7);
  });

  it("handles negative numbers", () => {
    expect(solve([10, -2, -1, 0, 1, 50])).toBe(4);
  });
});
