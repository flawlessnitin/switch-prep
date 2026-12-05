# Snake and Ladder

## Requirements
- Configurable board size (default 100) with non-overlapping snakes and ladders.
- Support 2+ players taking turns in order.
- Configurable dice (injectable roller for deterministic testing).
- Exact-roll rule to reach the final cell (if overshoot, stay put).
- Track game state (`IN_PROGRESS`, `FINISHED`) and winner.
