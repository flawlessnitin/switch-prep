# Arrays & Hashing

## Key Idea
Use hash maps or hash sets for O(1) average lookup/counting, or prefix/frequency arrays when the key domain is bounded.

## When to Use
- Need fast existence checks, pair/complement lookup, or frequency counting
- Grouping items by a canonical key (e.g. sorted string or frequency signature)
- Prefix sums combined with a map for subarray sum targets

## Complexity
- Time: O(n) average for single-pass hashing; O(n log n) if sorting is used
- Space: O(n) for map/set

## Common Mistakes
- Mutating an array while iterating over indices
- Forgetting empty array or single-element edge cases
- Using `Object` instead of `Map` when keys can collide with prototype properties
