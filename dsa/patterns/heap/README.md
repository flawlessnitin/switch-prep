# Heap / Priority Queue

## Key Idea
Maintain a binary heap (`dsa/lib/MinHeap.ts`) to access or extract the minimum/maximum element in O(log n) while streaming or scheduling items.

## When to Use
- Top-K largest/smallest/frequent elements
- Merging K sorted lists/streams
- Scheduling, median maintenance (two heaps), or Dijkstra's shortest path

## Complexity
- Time: O(n log k) for top-k; O(n log n) for full heap sort
- Space: O(k) or O(n)

## Common Mistakes
- Using a min-heap when a max-heap comparator is needed (or vice versa)
- Not capping heap size at `k` for top-k problems
- Mutating an object after pushing it into the heap without re-heapifying
