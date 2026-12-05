# Stack

## Key Idea
Use LIFO order to track unresolved state, or maintain a monotonic increasing/decreasing stack to find the next greater/smaller element.

## When to Use
- Matching brackets, nested structures, or expression evaluation
- Next greater/smaller element, histogram area, or span problems
- Simulating recursion iteratively

## Complexity
- Time: O(n) amortized (each element is pushed and popped at most once)
- Space: O(n) worst case

## Common Mistakes
- Forgetting to check `stack.length > 0` before peeking/popping
- Storing values on a monotonic stack when indices are needed for width/distance
- Leaving remaining elements unprocessed after the main loop
