# Linked List

## Key Idea
Manipulate `next` pointers carefully using dummy head nodes and fast/slow pointers to avoid special-casing the head.

## When to Use
- Reversing lists/sublists in-place
- Cycle detection, finding middle node, or k-th from end (fast/slow pointers)
- Merging or partitioning lists

## Complexity
- Time: O(n)
- Space: O(1) iterative

## Common Mistakes
- Losing reference to `curr.next` before overwriting it
- Not using a dummy node when the head might change
- Dereferencing `fast.next.next` without checking `fast && fast.next`
