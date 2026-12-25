/**
 * Problem: Koko Eating Bananas (LeetCode #875)
 * Pattern: binary-search
 * Difficulty: Medium
 *
 * Statement:
 *   Koko loves to eat bananas. There are `n` piles of bananas, the i-th pile has
 *   `piles[i]` bananas. The guards have gone and will come back in `h` hours.
 *   Each hour, she chooses one pile and eats `k` bananas from it (if the pile has
 *   fewer than `k` bananas, she eats all of them and won't eat more during that hour).
 *   Return the minimum integer `k` such that she can eat all the bananas within `h` hours.
 *
 * Example 1:
 *   Input: piles = [3, 6, 7, 11], h = 8
 *   Output: 4
 *
 * Example 2:
 *   Input: piles = [30, 11, 23, 4, 20], h = 5
 *   Output: 30
 *
 * Example 3:
 *   Input: piles = [30, 11, 23, 4, 20], h = 6
 *   Output: 23
 *
 * Constraints:
 *   - 1 <= piles.length <= 10^4
 *   - piles.length <= h <= 10^9
 *   - 1 <= piles[i] <= 10^9
 *
 * Approach:
 *   - Brute Force: Speed `k = 1` se lekar `max(piles)` tak har speed check karo;
 *     jahan `totalHours <= h` mile, wahi answer -> O(n * m) time, O(1) space.
 *   - Optimal (Binary Search on Answer):
 *     1. Minimum possible speed `start = 1` aur maximum possible speed `end = max(piles)`
 *        (kyunki `max(piles)` speed par har pile 1 ghante mein khatam ho jayega).
 *     2. `mid` speed par total hours nikaalo: har pile ke liye `Math.ceil(pile / mid)` jodo.
 *     3. Agar `totalHours <= h` hai, toh `mid` ek valid speed hai — usse `ans` mein save karo
 *        aur aur chhoti speed dhundhne ke liye `end = mid - 1` karo.
 *     4. Agar `totalHours > h` hai, toh speed bahut slow hai — `start = mid + 1` karo.
 *
 * Complexity:
 *   Time: O(n * log m), jahan n = piles.length aur m = max(piles)
 *   Space: O(1)
 *
 * Edge cases:
 *   - Empty `piles` -> 0
 *   - Single pile (e.g. `[10], h = 3` -> 4; `[10], h = 100` -> 1)
 *   - `h === piles.length` -> answer hamesha `max(piles)` hota hai
 *   - Unsorted `piles` (max loop se nikaalo, `.sort()` se nahi)
 *   - Very large `h` -> minimum speed `1`
 */

import { describe, expect, it } from "bun:test";

function getEatingHours(piles: number[], speed: number): number {
  let totalHours = 0;
  for (const pile of piles) {
    totalHours += Math.ceil(pile / speed);
  }
  return totalHours;
}

export function minEatingSpeed(piles: number[], h: number): number {
  if (piles.length === 0) return 0;

  let maxPile = 0;
  for (const pile of piles) {
    if (pile > maxPile) maxPile = pile;
  }

  let start = 1;
  let end = maxPile;
  let ans = maxPile;

  while (start <= end) {
    const mid = Math.floor(start + (end - start) / 2);
    const totalHours = getEatingHours(piles, mid);

    if (totalHours <= h) {
      ans = mid;
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }

  return ans;
}

describe("Koko Eating Bananas", () => {
  it("handles LeetCode/NeetCode example 1", () => {
    expect(minEatingSpeed([3, 6, 7, 11], 8)).toBe(4);
  });

  it("handles LeetCode/NeetCode example 2 (h equals piles length)", () => {
    expect(minEatingSpeed([30, 11, 23, 4, 20], 5)).toBe(30);
  });

  it("handles LeetCode/NeetCode example 3", () => {
    expect(minEatingSpeed([30, 11, 23, 4, 20], 6)).toBe(23);
  });

  it("handles single pile with various hours", () => {
    expect(minEatingSpeed([10], 3)).toBe(4);
    expect(minEatingSpeed([10], 1)).toBe(10);
    expect(minEatingSpeed([10], 100)).toBe(1);
  });

  it("handles very large h (minimum speed 1)", () => {
    expect(minEatingSpeed([1, 2, 3, 4], 100)).toBe(1);
  });

  it("handles empty piles", () => {
    expect(minEatingSpeed([], 5)).toBe(0);
  });
});
