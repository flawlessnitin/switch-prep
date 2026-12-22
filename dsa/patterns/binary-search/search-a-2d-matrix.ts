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
 *   - Double Binary Search: first binary search to find the candidate row,
 *     then binary search inside that row.
 *   - Flattened Binary Search: treat the m x n matrix as a sorted 1D array of
 *     length m * n, mapping `mid` to `row = Math.floor(mid / cols)`, `col = mid % cols`.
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
  let m = matrix.length;
  let result = false;
  for (let i = 0; i < m; i++) {
    let n = matrix[i].length;
    let start = 0;
    let end = n - 1;
    while (start <= end) {
      let mid = Math.floor(start + (end - start) / 2);
      if (matrix[i][mid] === target) {
        return true;
      }

      if (matrix[i][mid] > target) {
        end = mid - 1;
      } else {
        start = mid + 1;
      }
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
