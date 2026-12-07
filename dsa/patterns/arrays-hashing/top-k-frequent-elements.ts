/**
 * Problem: Top K Frequent Elements (LeetCode #347)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/top-k-elements-in-list
 *
 * Statement:
 *   Given an integer array `nums` and an integer `k`, return the `k` most
 *   frequent elements within the array. You may return the output in any order.
 *
 *   The test cases are generated such that the answer is always unique.
 *
 * Examples:
 *   Example 1:
 *     Input: nums = [1, 2, 2, 3, 3, 3], k = 2
 *     Output: [2, 3]
 *
 *   Example 2:
 *     Input: nums = [7, 7], k = 1
 *     Output: [7]
 *
 * Constraints:
 *   - 1 <= nums.length <= 10^4
 *   - -1000 <= nums[i] <= 1000
 *   - 1 <= k <= number of distinct elements in nums
 *
 * Approach:
 *   Bucket Sort:
 *   1. Count how many times each number appears using a Map.
 *   2. Create `buckets` array where index = frequency (count), and store
 *      numbers at `buckets[count]`.
 *   3. Walk backwards from the highest frequency bucket down to 1 and collect
 *      the first `k` numbers.
 *
 * Complexity:
 *   Time: O(n) — counting, bucketing, and collecting all take linear time
 *   Space: O(n) — for the Map and the buckets array
 *
 * Edge cases:
 *   - Negative numbers (e.g. [-1, -1])
 *   - Single unique element (e.g. [7, 7], k = 1)
 *   - k equals number of distinct elements
 */

import { describe, expect, it } from "bun:test";

export function solve(nums: number[], k: number): number[] {
  if (k === 0 || nums.length === 0) {
    return [];
  }

  // Step 1: Har number kitni baar aaya hai, woh Map me gino
  // Example: [1, 2, 2, 3, 3, 3] -> Map { 1 => 1, 2 => 2, 3 => 3 }
  const counts = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i]!;
    if (counts.has(num)) {
      const oldCount = counts.get(num)!;
      counts.set(num, oldCount + 1);
    } else {
      counts.set(num, 1);
    }
  }

  // Step 2: Ek "buckets" array banao jahan index = number kitni baar aaya (frequency)
  // Koi bhi number zyada se zyada `nums.length` baar hi aa sakta hai,
  // isliye index 0 se `nums.length` tak khali lists banao.
  const buckets: number[][] = [];
  for (let i = 0; i <= nums.length; i++) {
    buckets.push([]);
  }

  // Har number ko uske count wale index (bucket) me daal do
  // Example: 3 teen baar aaya hai, toh buckets[3] me 3 daal do
  for (const [num, count] of counts) {
    buckets[count]!.push(num);
  }

  // Step 3: Sabse bade index (sabse zyada baar aaye numbers) se peeche ki taraf chalo
  // Aur tab tak numbers `result` me daalte jao jab tak `k` numbers na mil jayein
  const result: number[] = [];
  for (let freq = buckets.length - 1; freq >= 1; freq--) {
    const bucket = buckets[freq]!;
    for (let i = 0; i < bucket.length; i++) {
      result.push(bucket[i]!);
      if (result.length === k) {
        return result;
      }
    }
  }

  return result;
}

describe("Top K Frequent Elements", () => {
  it("returns top 2 frequent elements (Example 1)", () => {
    const output = solve([1, 2, 2, 3, 3, 3], 2);
    expect(output.sort((a, b) => a - b)).toEqual([2, 3]);
  });

  it("handles single unique element (Example 2)", () => {
    expect(solve([7, 7], 1)).toEqual([7]);
  });

  it("handles negative numbers", () => {
    const output = solve([-1, -1, 2, 2, 2, 3], 2);
    expect(output.sort((a, b) => a - b)).toEqual([-1, 2]);
  });
});
