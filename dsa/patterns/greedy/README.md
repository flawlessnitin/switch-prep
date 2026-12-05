# Greedy

## Key Idea
Make the locally optimal choice at each step when the problem has the greedy-choice property and optimal substructure.

## When to Use
- Jump/reachability problems, gas station, task scheduling
- Partitioning or interval selection where local optimum never hurts global optimum

## Complexity
- Time: O(n) or O(n log n) if sorting is required
- Space: O(1) to O(n)

## Common Mistakes
- Assuming greedy works without checking a counterexample (when DP is actually needed)
- Sorting by the wrong key
- Missing negative or zero edge cases
