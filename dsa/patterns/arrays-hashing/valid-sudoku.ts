/**
 * Problem: Valid Sudoku (LeetCode #36)
 * Pattern: arrays-hashing
 * Difficulty: Medium
 * Link: https://neetcode.io/problems/valid-sudoku
 *
 * Statement:
 *   You are given a 9 x 9 Sudoku board `board`. A Sudoku board is valid if the
 *   following rules are followed:
 *     1. Each row must contain the digits 1-9 without duplicates.
 *     2. Each column must contain the digits 1-9 without duplicates.
 *     3. Each of the nine 3 x 3 sub-boxes of the grid must contain the digits
 *        1-9 without duplicates.
 *
 *   Return `true` if the Sudoku board is valid, otherwise return `false`.
 *
 *   Note:
 *     - A Sudoku board (partially filled) could be valid even if it is not
 *       completely filled or solvable.
 *     - Only the filled cells need to be validated; empty cells are represented
 *       by `'.'` and should be ignored.
 *
 * Examples:
 *   Example 1:
 *     Input: board =
 *       [
 *         ["5","3",".",".","7",".",".",".","."],
 *         ["6",".",".","1","9","5",".",".","."],
 *         [".","9","8",".",".",".",".","6","."],
 *         ["8",".",".",".","6",".",".",".","3"],
 *         ["4",".",".","8",".","3",".",".","1"],
 *         ["7",".",".",".","2",".",".",".","6"],
 *         [".","6",".",".",".",".","2","8","."],
 *         [".",".",".","4","1","9",".",".","5"],
 *         [".",".",".",".","8",".",".","7","9"]
 *       ]
 *     Output: true
 *
 *   Example 2:
 *     Input: board =
 *       [
 *         ["8","3",".",".","7",".",".",".","."],
 *         ["6",".",".","1","9","5",".",".","."],
 *         [".","9","8",".",".",".",".","6","."],
 *         ["8",".",".",".","6",".",".",".","3"],
 *         ["4",".",".","8",".","3",".",".","1"],
 *         ["7",".",".",".","2",".",".",".","6"],
 *         [".","6",".",".",".",".","2","8","."],
 *         [".",".",".","4","1","9",".",".","5"],
 *         [".",".",".",".","8",".",".","7","9"]
 *       ]
 *     Output: false
 *     Explanation: Same as Example 1, except the "5" in the top-left corner is
 *       modified to "8". There are two "8"s in the top-left 3 x 3 sub-box (and
 *       in column 0), so the board is invalid.
 *
 * Constraints:
 *   - board.length == 9
 *   - board[i].length == 9
 *   - board[i][j] is a digit '1'-'9' or '.'.
 *
 * Approach:
 *   <Key idea>
 *
 * Complexity:
 *   Time: O(...)
 *   Space: O(...)
 *
 * Edge cases:
 *   - Board with all '.' (completely empty) -> true
 *   - Duplicate in same row only
 *   - Duplicate in same column only
 *   - Duplicate in same 3 x 3 sub-box only (different row and column)
 */

import { describe, expect, it } from "bun:test";

export function isValidSudoku(board: string[][]): boolean {
  // 1. Validate rows
  for (let row = 0; row < 9; row++) {
    const st = new Set<string>();

    for (let col = 0; col < 9; col++) {
      const value = board[row][col];

      if (value === ".") continue;

      if (st.has(value)) return false;

      st.add(value);
    }
  }

  // 2. Validate columns
  for (let col = 0; col < 9; col++) {
    const st = new Set<string>();

    for (let row = 0; row < 9; row++) {
      const value = board[row][col];

      if (value === ".") continue;

      if (st.has(value)) return false;

      st.add(value);
    }
  }

  // 3. Validate 3x3 sub-boxes
  for (let sr = 0; sr < 9; sr += 3) {
    for (let sc = 0; sc < 9; sc += 3) {
      const st = new Set<string>();

      for (let row = sr; row < sr + 3; row++) {
        for (let col = sc; col < sc + 3; col++) {
          const value = board[row][col];

          if (value === ".") continue;

          if (st.has(value)) return false;

          st.add(value);
        }
      }
    }
  }

  return true;
}

describe("Valid Sudoku", () => {
  it("returns true for a valid board (Example 1)", () => {
    const board = [
      ["5", "3", ".", ".", "7", ".", ".", ".", "."],
      ["6", ".", ".", "1", "9", "5", ".", ".", "."],
      [".", "9", "8", ".", ".", ".", ".", "6", "."],
      ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
      ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
      ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
      [".", "6", ".", ".", ".", ".", "2", "8", "."],
      [".", ".", ".", "4", "1", "9", ".", ".", "5"],
      [".", ".", ".", ".", "8", ".", ".", "7", "9"],
    ];
    expect(isValidSudoku(board)).toBe(true);
  });

  it("returns false for an invalid board (Example 2)", () => {
    const board = [
      ["8", "3", ".", ".", "7", ".", ".", ".", "."],
      ["6", ".", ".", "1", "9", "5", ".", ".", "."],
      [".", "9", "8", ".", ".", ".", ".", "6", "."],
      ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
      ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
      ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
      [".", "6", ".", ".", ".", ".", "2", "8", "."],
      [".", ".", ".", "4", "1", "9", ".", ".", "5"],
      [".", ".", ".", ".", "8", ".", ".", "7", "9"],
    ];
    expect(isValidSudoku(board)).toBe(false);
  });
});
