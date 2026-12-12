/**
 * Problem: Product of Array Except Self (LeetCode #238)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/products-of-array-discluding-self
 *
 * Statement:
 *   Given an integer array `nums`, return an array `output` where `output[i]`
 *   is the product of all the elements of `nums` except `nums[i]`.
 *
 *   Follow-up: Could you solve it in O(n) time without using the division operation?
 *
 * Examples:
 *   Example 1:
 *     Input: nums = [1, 2, 4, 6]
 *     Output: [48, 24, 12, 8]
 *
 *   Example 2:
 *     Input: nums = [-1, 0, 1, 2, 3]
 *     Output: [0, -6, 0, 0, 0]
 *
 * Constraints:
 *   - 2 <= nums.length <= 100,000
 *   - -30 <= nums[i] <= 30
 *   - Each product is guaranteed to fit in a 32-bit integer.
 *
 * Approach:
 *   <Key idea>
 *
 * Complexity:
 *   Time: O(...)
 *   Space: O(...)
 *
 * Edge cases:
 *   - Array containing one zero (e.g. [-1, 0, 1, 2, 3])
 *   - Array containing two or more zeros (e.g. [0, 0, 2])
 *   - Negative numbers
 */

import { describe, expect, it } from "bun:test";

export function solve(nums: number[]): number[] {
  const res: number[] = new Array(nums.length).fill(1);
  // 1. Prefix calculate kr
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  // 2. Suffix calculate kr
  let suffix = 1;
  for (let j = nums.length - 1; j >= 0; j--) {
    res[j] *= suffix;
    suffix *= nums[j];
  }

  // 3. resultant array m value push kr (value = prefix * suffix)

  // 4. return resultant array
  return res;
}

describe("Product of Array Except Self", () => {
  it("handles basic example", () => {
    expect(solve([])).toEqual([]);
  });
});
