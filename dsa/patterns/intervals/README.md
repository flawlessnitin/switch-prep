# Intervals

## Key Idea
Sort intervals by start time (for merging/inserting) or end time (for maximum non-overlapping selection) and process in a single sweep.

## When to Use
- Merging overlapping intervals or inserting a new interval
- Meeting rooms / minimum concurrent resources (sweep line or min-heap on end times)
- Scheduling maximum non-overlapping intervals

## Complexity
- Time: O(n log n) due to sorting
- Space: O(n) for output or heap

## Common Mistakes
- Sorting by start time when greedy end-time sorting is required
- Off-by-one on touching intervals (`[1, 3]` and `[3, 5]` — check if boundary counts as overlap)
- Forgetting empty input
