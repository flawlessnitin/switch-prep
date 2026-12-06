/**
 * Problem: Contains Duplicate
 * Pattern: arrays-hashing
 * Difficulty: Easy
 *
 * Statement:
 *   Given an integer array nums, return true if any value appears more than once in the array, otherwise return false
 * 
 * Example 1:
 *   Input: nums = [1, 2, 3, 3]
 *   Output: true
 *
 * Example 2:
 *   Input: nums = [1, 2, 3, 4]
 *   Output: false

 * 0 <= nums.length <= 10^5
 *   -10^9 <= nums[i] <= 10^9
 *
 * Approach:
 *    - Brute: nested loops -> O(n^2) time, O(1) space
 *   - Better: sort + check adjacent -> O(n log n) time, O(1) space
 *  - Optimal: single pass with Set (value -> seen), check if already in Set
 *
 * Complexity:
 *   Time: O(...)
 *   Space: O(...)
 *
 * Edge cases:
 *   - Empty input
 *   - Single element
 *   - Duplicates / negatives
 */

import { describe, expect, it } from "bun:test";

export function solve(nums: number[]): boolean {
  // ek Map bana jo iske elements ke count ko store kare
  const seem = new Map<number, number>();

  // iterate kar array ke elements pe
  for(let i = 0; i < nums.length; i++) {
    // agar element already Map m hai, return true
    if(seem.has(nums[i])) {
      return true;
    }
    // agar nahi hai, add kar Map m
    seem.set(nums[i], 1);
  }
  return false;
}

describe("Contains Duplicate", () => {
  it("handles basic example", () => {
    expect(solve([1, 2, 3, 3])).toBeTrue();
  });
  it("handles no duplicates", () => {
    expect(solve([1, 2, 3, 4])).toBeFalse();
  });
});
