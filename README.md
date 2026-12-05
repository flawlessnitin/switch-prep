# Switch Prep Workspace

24-week interview preparation workspace starting Monday, 30-Nov-2026.
Target: Product-based companies (SDE-1 / SDE-2 full-stack or backend-heavy roles).
Language: TypeScript (Bun).

## Daily Routine (Mon-Fri, 2 hours)

- **75 min — DSA**: Solve problems in `dsa/patterns/<pattern>/`. Use `bun run new-problem <pattern> <name>` to scaffold and log.
- **30 min — Fundamentals**: Pick a question from `fundamentals/<topic>/interview-questions.md`, answer aloud or write in `notes.md`.
- **15 min — Speaking**: Pick a prompt from `speaking/prompts.md` and explain it aloud in English for 3-5 minutes without notes, then refine.

## Weekend Routine

- **Saturday**: Timed mock / machine coding / system design (`mocks/mock-log.md`) + revisit weak DSA patterns from `tracker/dsa-tracker.csv`.
- **Sunday**: Fill `tracker/weekly-review.md`, plan next week, and rest.

## Quick Commands

```bash
# Show today's focus, fundamentals, speaking prompt, and Friday networking reminder
bun run today

# Preview a specific date
bun run today --date 2026-11-30

# Create a new DSA problem file and append to tracker/dsa-tracker.csv
bun run new-problem arrays-hashing two-sum

# Run DSA library tests
cd dsa && bun test
```
