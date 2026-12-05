# Graphs

## Key Idea
Model entities and relationships as vertices and edges; traverse with BFS (shortest unweighted path), DFS (connectivity/cycles), Topological Sort (DAG dependencies), or Union-Find (`dsa/lib/UnionFind.ts`).

## When to Use
- Grids/islands, connected components, cycle detection
- Course/task ordering (topological sort)
- Shortest paths (BFS for unweighted, Dijkstra for non-negative weights)

## Complexity
- Time: O(V + E) for BFS/DFS/toposort; O((V + E) log V) for Dijkstra
- Space: O(V + E) for adjacency list and visited set

## Common Mistakes
- Marking nodes visited when popping instead of when pushing to BFS queue (causes duplicates)
- Confusing directed vs undirected cycle detection logic
- Not handling disconnected components
