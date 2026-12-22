/**
 * Problem: Search a 2D Matrix (LeetCode #74)
 * Pattern: binary-search
 * Difficulty: Medium
 *
 * Statement:
 *   You are given an m x n 2D integer array `matrix` and an integer `target`.
 *   - Each row in `matrix` is sorted in non-decreasing order.
 *   - The first integer of every row is greater than the last integer of the previous row.
 *   Return `true` if `target` is in `matrix` or `false` otherwise.
 *   You must write a solution in O(log(m * n)) time complexity.
 *
 * Example 1:
 *   Input: matrix = [[1, 2, 4, 8],  [10, 11, 12, 13], [14, 20, 30, 40]], target = 10
 *   Output: true
 *
 * Example 2:
 *   Input: matrix = [[1, 2, 4, 8], [10, 11, 12, 13], [14, 20, 30, 40]], target = 15
 *   Output: false
 *
 * Constraints:
 *   - m == matrix.length, n == matrix[i].length
 *   - 1 <= m, n <= 100
 *   - -10000 <= matrix[i][j], target <= 10000
 *
 * Approach:
 *   - Brute Force: Har row aur har column check karo -> O(m * n) time, O(1) space.
 *   - Better (Current): Har row par ek-ek karke jaate hain (`for` loop `0` se `m - 1`),
 *     aur har row ke andar Binary Search lagate hain -> O(m * log n) time, O(1) space.
 *   - Optimal (Double Binary Search / Flattened Binary Search):
 *     Pehle rows par Binary Search se sahi row dhundho (ya poori matrix ko 1D sorted array
 *     maan kar ek hi Binary Search lagao: `row = Math.floor(mid / cols)`, `col = mid % cols`)
 *     -> O(log(m * n)) time, O(1) space.
 *
 * Complexity:
 *   Time: O(log(m * n))
 *   Space: O(1)
 *
 * Edge cases:
 *   - Empty matrix `[]` or empty row `[[]]` -> false
 *   - 1 x 1 matrix (found and not found)
 *   - Single row or single column matrix
 *   - Target at top-left (0, 0) or bottom-right (m - 1, n - 1)
 *   - Target smaller than smallest or larger than largest element
 */

import { describe, expect, it } from "bun:test";

export function searchMatrix(matrix: number[][], target: number): boolean {
  if (matrix.length === 0 || matrix[0].length === 0) return false;
  let rowLength = matrix.length;
  let colLength = matrix[0].length;
  let start = 0;
  let end = rowLength * colLength - 1;
  while(start <= end) {
    let mid = Math.floor(start + (end - start) / 2);
    let row = Math.floor(mid / colLength);
    let col = mid % colLength;
    if(matrix[row][col] === target) {
      return true;
    }
    if(matrix[row][col] > target) {
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }
  return false;
}

describe("Search a 2D Matrix", () => {
  it("handles NeetCode example 1 (target found)", () => {
    const matrix = [
      [1, 2, 4, 8],
      [10, 11, 12, 13],
      [14, 20, 30, 40],
    ];
    expect(searchMatrix(matrix, 10)).toBe(true);
  });

  it("handles NeetCode example 2 (target not found)", () => {
    const matrix = [
      [1, 2, 4, 8],
      [10, 11, 12, 13],
      [14, 20, 30, 40],
    ];
    expect(searchMatrix(matrix, 15)).toBe(false);
  });

  it("finds target at top-left and bottom-right corners", () => {
    const matrix = [
      [1, 3, 5, 7],
      [10, 11, 16, 20],
      [23, 30, 34, 60],
    ];
    expect(searchMatrix(matrix, 1)).toBe(true);
    expect(searchMatrix(matrix, 60)).toBe(true);
  });

  it("handles single element matrix", () => {
    expect(searchMatrix([[1]], 1)).toBe(true);
    expect(searchMatrix([[1]], 0)).toBe(false);
  });

  it("handles single row and single column matrices", () => {
    expect(searchMatrix([[1, 3, 5, 7]], 5)).toBe(true);
    expect(searchMatrix([[1], [3], [5], [7]], 3)).toBe(true);
    expect(searchMatrix([[1], [3], [5], [7]], 4)).toBe(false);
  });

  it("handles empty matrix or out-of-range targets", () => {
    expect(searchMatrix([], 1)).toBe(false);
    expect(searchMatrix([[]], 1)).toBe(false);
    expect(searchMatrix([[2, 4], [6, 8]], 1)).toBe(false);
    expect(searchMatrix([[2, 4], [6, 8]], 10)).toBe(false);
  });
});
