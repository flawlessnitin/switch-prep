/**
 * Problem: Binary Search (LeetCode #704)
 * Pattern: binary-search
 * Difficulty: Easy
 *
 * Statement:
 *   Given an array of integers `nums` which is sorted in ascending order, and an
 *   integer `target`, write a function to search `target` in `nums`.
 *   If `target` exists, return its index. Otherwise, return -1.
 *   You must write an algorithm with O(log n) runtime complexity.
 *
 * Example 1:
 *   Input: nums = [-1, 0, 2, 4, 6, 8], target = 4
 *   Output: 3
 *
 * Example 2:
 *   Input: nums = [-1, 0, 2, 4, 6, 8], target = 3
 *   Output: -1
 *
 * Constraints:
 *   - 1 <= nums.length <= 10^4
 *   - -10^4 < nums[i], target < 10^4
 *   - All integers in `nums` are unique
 *   - `nums` is sorted in ascending order
 *
 * Approach:
 *   - Maintain `left = 0` and `right = nums.length - 1`.
 *   - While `left <= right`, compute `mid = left + Math.floor((right - left) / 2)`.
 *   - If `nums[mid] === target`, return `mid`.
 *   - If `nums[mid] < target`, move `left = mid + 1`; else move `right = mid - 1`.
 *
 * Complexity:
 *   Time: O(log n)
 *   Space: O(1)
 *
 * Edge cases:
 *   - Empty array -> -1
 *   - Single element (found and not found)
 *   - Target at index 0 or last index
 *   - Target smaller than smallest or larger than largest element
 *   - Negative numbers
 */

import { describe, expect, it } from "bun:test";

export function search(nums: number[], target: number): number {
  let start = 0;
  let end = nums.length - 1;
  let index = -1;

  while (start <= end) {
    const mid = Math.floor(start + (end - start) / 2);

    if (nums[mid] >= target) {
      if (nums[mid] === target) {
        index = mid;
      }
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }

  return index;
}

describe("Binary Search", () => {
  it("finds target in the middle", () => {
    expect(search([-1, 0, 2, 4, 6, 8], 4)).toBe(3);
  });

  it("returns -1 when target does not exist", () => {
    expect(search([-1, 0, 2, 4, 6, 8], 3)).toBe(-1);
  });

  it("finds target at boundaries (first and last index)", () => {
    expect(search([-1, 0, 3, 5, 9, 12], -1)).toBe(0);
    expect(search([-1, 0, 3, 5, 9, 12], 12)).toBe(5);
  });

  it("handles single element array", () => {
    expect(search([5], 5)).toBe(0);
    expect(search([5], -5)).toBe(-1);
  });

  it("handles empty array", () => {
    expect(search([], 5)).toBe(-1);
  });

  it("handles target out of array range", () => {
    expect(search([1, 3, 5, 7], 0)).toBe(-1);
    expect(search([1, 3, 5, 7], 10)).toBe(-1);
  });
});
