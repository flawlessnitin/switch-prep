# Sliding Window

## Key Idea
Maintain a contiguous subarray/substring `[left, right]` and expand `right` while shrinking `left` when the window invariant breaks.

## When to Use
- Contiguous subarray or substring optimization (longest, shortest, count)
- Fixed-size window aggregates or variable-size window with a monotonic condition

## Complexity
- Time: O(n) amortized (each pointer moves at most n times)
- Space: O(k) for window state (e.g. frequency map)

## Common Mistakes
- Using `if` instead of `while` when shrinking the left pointer
- Updating the answer before the window is valid (or after invalidating it)
- Applying sliding window when negative numbers break monotonicity
