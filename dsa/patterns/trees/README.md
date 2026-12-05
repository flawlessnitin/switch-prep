# Trees

## Key Idea
Solve recursively via DFS (pre/in/post-order) by combining subtree results, or level-by-level via BFS with a queue.

## When to Use
- Hierarchical data, BST validation/search, LCA, path sums, diameter/height
- Level-order traversal, zigzag, right-side view (BFS)
- Serialization/deserialization

## Complexity
- Time: O(n) visiting each node once
- Space: O(h) recursion stack (O(log n) balanced, O(n) skewed) or O(w) queue width

## Common Mistakes
- Confusing height/depth definitions (nodes vs edges)
- Returning a global-best value instead of the single-branch value needed by the parent
- Assuming a binary tree is a BST without checking range bounds `(min, max)`
