# Two Pointers

## Key Idea
Maintain two indices moving toward each other or in the same direction to eliminate nested loops on sorted or linear structures.

## When to Use
- Input is sorted (or can be sorted) and you need pairs/triplets matching a target
- Palindrome checks or in-place array partitioning/deduplication
- Merging two sorted sequences

## Complexity
- Time: O(n) after optional O(n log n) sort
- Space: O(1) extra space

## Common Mistakes
- Forgetting to skip duplicate elements when unique tuples are required
- Moving the wrong pointer or using `<` instead of `<=`
- Off-by-one errors at boundaries
