# Backtracking

## Key Idea
Explore a decision tree via DFS: choose an option, recurse, and undo the choice (backtrack) to explore other branches.

## When to Use
- Generating all valid permutations, combinations, subsets, or partitions
- Constraint satisfaction (N-Queens, Sudoku, Word Search)

## Complexity
- Time: Exponential, typically O(2^n) or O(n!) depending on branching factor
- Space: O(n) recursion depth plus output storage

## Common Mistakes
- Pushing a mutable reference (`path`) into results instead of a copy (`[...path]`)
- Failing to sort and skip duplicates when unique combinations/permutations are required
- Missing pruning conditions, causing TLE
