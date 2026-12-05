# Tries

## Key Idea
Store strings character-by-character in a prefix tree so shared prefixes share nodes and lookups take O(L) time.

## When to Use
- Autocomplete, prefix matching, or dictionary word search with wildcards
- Word search on a 2D grid with multiple words
- Bitwise trie for maximum XOR pairs

## Complexity
- Time: O(L) per insert/search where L is word length
- Space: O(total characters across unique prefixes)

## Common Mistakes
- Forgetting `isEnd` flag (confusing prefix match with full word match)
- Not pruning dead branches during backtracking on large grids
- High memory usage if alphabet/nodes are not bounded
