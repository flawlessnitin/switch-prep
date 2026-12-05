# Binary Search

## Key Idea
Repeatedly halve a monotonic search space—either on a sorted array or on an answer range where `isValid(mid)` is monotonic.

## When to Use
- Searching in sorted or rotated sorted arrays
- Finding first/last occurrence (lower/upper bound)
- "Minimize the maximum" or "maximize the minimum" over a monotonic predicate

## Complexity
- Time: O(log n) or O(n log(range)) for binary search on answer
- Space: O(1) iterative

## Common Mistakes
- Integer overflow or infinite loops when `mid` doesn't advance (`left = mid` without `ceil`)
- Mixing inclusive `[left, right]` and half-open `[left, right)` bounds
- Missing edge cases when target is smaller than all or larger than all elements
