/**
 * Problem: Two Sum (LeetCode #1)
 * Pattern: arrays-hashing
 * Difficulty: Easy
 *
 * Statement:
 *   Given an array of integers `nums` and an integer `target`, return indices
 *   of the two numbers such that they add up to `target`.
 *   Assume at most one valid pair; cannot use the same element twice.
 *
 * Approach:
 *   - Brute: nested loops -> O(n^2) time, O(1) space
 *   - Better: sort [val, idx] pairs + two pointers -> O(n log n) time, O(n) space
 *   - Optimal: single pass with Map (value -> index), check (target - nums[i])
 *
 * Complexity:
 *   Time: O(n)
 *   Space: O(n)
 *
 * Edge cases:
 *   - Empty or single element -> []
 *   - Duplicate values (e.g. [3, 3], target = 6)
 *   - Negative numbers / zero
 *   - Match at index 0 (check `!== undefined`, not truthy!)
 */

import { describe, expect, it } from "bun:test";

export function solve(nums: number[], target: number): number[] {
  // TODO: implement
  // 1. Khaali Magic Diary banayi jisme "number -> uska index" store hoga
  const seen = new Map<number, number>();

  // 2. Har number ko sirf EK baar dekhenge (i = 0, 1, 2...)
  for (let i = 0; i < nums.length; i++) {
    // 3. Mujhe target poora karne ke liye kaunsa number chahiye?
    const need = target - nums[i];

    // 4. Diary me check karo: kya 'need' pehle se likha hai?
    const matchIndex = seen.get(need);

    // 5. Agar mil gaya (undefined nahi hai), toh dono seats return kar do!
    if (matchIndex != undefined) {
      return [matchIndex, i];
    }

    // 6. Nahi mila, toh current number aur uski seat Diary me likh do
    seen.set(nums[i], i);
  }

  // 7. Agar koi jodi nahi mili toh khaali array return karo
  return [];
}

describe("Two Sum", () => {
  it("handles basic example", () => {
    expect(solve([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("handles duplicate values", () => {
    expect(solve([3, 3], 6)).toEqual([0, 1]);
  });

  it("handles negative numbers", () => {
    expect(solve([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });

  it("returns empty array when no pair exists", () => {
    expect(solve([1, 2, 3], 10)).toEqual([]);
    expect(solve([], 5)).toEqual([]);
  });
});
