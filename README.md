# Advent of Code Solutions

This repository contains my solutions to [Advent of Code](https://adventofcode.com/) challenges over the years. All solutions are written in TypeScript and executed using [Bun](https://bun.sh/).

> **Note:** This repository is based on a template I created, which is available at [aoc-bun](https://github.com/BraedenKilburn/aoc-bun).

## Setup

```bash
bun install
cp .env.sample .env
```

Then fill in `.env` (Bun loads it automatically):

- `AOC_SESSION` - Your Advent of Code session cookie
- `AOC_CONTACT` - Contact address sent in the `User-Agent` when fetching inputs, as the [r/adventofcode automation FAQ](https://www.reddit.com/r/adventofcode/wiki/faqs/automation) asks
- `YEAR` - Optional; defaults to the current year

## Daily Flow

1. **Generate the day** (fetches your input and scaffolds the files):

   ```bash
   bun run aoc:generate --day 1
   ```

2. **Add the example**: paste the puzzle's example into `example.txt`, and its answers into `expected` in `index.test.ts`.
3. **Shape the input** in `parse.ts` if the default (one string per line) isn't what you need. Both the runner and the tests use it.
4. **Solve against the example** until the tests pass:

   ```bash
   bun test src/2026/1            # each test stays skipped until its answer is filled in
   bun run test:watch src/2026/1  # same, re-running on every save
   bun run aoc:watch 1            # runs the solution on every save
   ```

5. **Run on your real input**: in `index.ts`, switch the import from `./example.txt` to `./input.txt`, then:

   ```bash
   bun run aoc 1
   ```

6. **Repeat** steps 2–5 for part two, then commit (inputs stay out of git).

## Commands

| Command                                         | What it does                                                            |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| `bun run aoc [year] <day>`                      | Run both parts and print the answers with timings                       |
| `bun run aoc:watch [year] <day>`                | Same, re-running on every save                                          |
| `bun run aoc:generate --day <day> [--year <y>]` | Scaffold a day and fetch its input                                      |
| `bun test [path]`                               | Run example tests, e.g. `bun test src/2026/1`                           |
| `bun run test:watch [path]`                     | Same, re-running on every save                                          |
| `bun run check`                                 | Typecheck, lint (Oxlint), format check (Oxfmt), and tests; CI runs this |
| `bun run format`                                | Format everything                                                       |
| `bun run lint:fix`                              | Apply automatic lint fixes                                              |

`year` defaults to `YEAR` from `.env`, then the current year.

## Structure

Solutions are organized by year and day (`src/<year>/<day>/`). Each day contains:

- `1.ts` - Solution for Part One
- `2.ts` - Solution for Part Two
- `index.ts` - Entry point that runs both parts and times them
- `parse.ts` - Turns the raw input into what both parts need (2026 onward)
- `index.test.ts` - Checks both parts against the example answers (2026 onward)
- `example.txt` - Example input (if used)
- `input.txt` - Puzzle input (gitignored, per the [AoC about page](https://adventofcode.com/about))

## Fresh Clone

Inputs aren't committed, so fetch them again by re-running the generator for each day you need:

```bash
bun run aoc:generate --day 1 --year 2025
```

It only creates files that are missing and only downloads an input that isn't already on disk, so existing solutions are never overwritten.

## Pulling Template Updates

Tooling comes from [aoc-bun](https://github.com/BraedenKilburn/aoc-bun) through a `template` remote:

```bash
git remote add template https://github.com/BraedenKilburn/aoc-bun.git  # once
git fetch template && git merge template/master
```

Keep this README and the solutions on conflicts; take the template's tooling.

## Requirements

- [Bun](https://bun.sh/) 1.3 or newer

## Author

Braeden Kilburn
