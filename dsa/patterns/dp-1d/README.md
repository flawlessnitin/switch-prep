# 1D Dynamic Programming

## Key Idea
Break a problem into overlapping subproblems indexed by a single state `dp[i]`, define the recurrence and base cases, and optionally optimize space to O(1).

## When to Use
- Counting ways, min/max cost, or reachability over a 1D sequence (stairs, houses, coins, LIS)
- Greedy fails because local choices affect future states

## Complexity
- Time: O(n) or O(n^2) depending on transitions per state
- Space: O(n) table, often reducible to O(1)

## Common Mistakes
- Wrong base case initialization (`0` vs `Infinity` vs `1`)
- Iterating coins vs amounts in the wrong loop order (permutations vs combinations)
- Off-by-one between 0-indexed input and 1-indexed DP array
