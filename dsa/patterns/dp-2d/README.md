# 2D Dynamic Programming

## Key Idea
Define a 2D state `dp[i][j]` representing subproblems over two sequences, a grid, or `(index, remaining_capacity)`.

## When to Use
- Grid paths and min-path sums
- Two-string problems (LCS, Edit Distance, interleaving)
- 0/1 Knapsack, subset sum, stock trading with cooldown/transactions

## Complexity
- Time: O(m * n)
- Space: O(m * n), often reducible to O(n) rolling array

## Common Mistakes
- Overwriting values needed for the current row when doing 1D space optimization (iterate backwards for 0/1 knapsack)
- Incorrectly initializing row 0 and column 0 base cases
- Confusing `i` and `j` bounds on non-square grids
