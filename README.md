# Advent of Code Solutions

This repository contains my solutions to [Advent of Code](https://adventofcode.com/) challenges over the years. All solutions are written in TypeScript and executed using [Bun](https://bun.sh/).

> **Note:** This repository is based on a template I created, which is available at [aoc-bun](https://github.com/BraedenKilburn/aoc-bun).

## Structure

Solutions are organized by year and day.

Each day contains:

- `1.ts` - Solution for Part One
- `2.ts` - Solution for Part Two
- `index.ts` - Entry point that runs both parts with benchmarking
- `input.txt` - Puzzle input (gitignored, per the [AoC about page](https://adventofcode.com/about))
- `example.txt` - Example input (if used)

## Usage

### Running a Solution

Run a specific day's solution:

```bash
bun run aoc [year] <day>
```

Example:

```bash
bun run aoc 1       # current year (or YEAR)
bun run aoc 2025 1
```

This will execute both parts of the solution and display results with performance metrics.

### Generating a New Day

To scaffold a new day's solution structure and fetch the input:

```bash
bun run aoc:generate --day <day> [--year <year>]
```

Set these in `.env` (see `.env.sample`):

- `AOC_SESSION` - Your Advent of Code session cookie
- `AOC_CONTACT` - Contact address sent in the `User-Agent`, as the [r/adventofcode automation FAQ](https://www.reddit.com/r/adventofcode/wiki/faqs/automation) asks
- `YEAR` - Optional; defaults to the current year

The script only creates files that are missing, so on a fresh clone it fetches your inputs without touching existing solutions.

### Watch Mode

Run a solution in watch mode for development:

```bash
bun run aoc:watch <year> <day>
```

### Checks

```bash
bun run check     # typecheck, lint (Oxlint), and format check (Oxfmt); CI runs this
bun run format    # format everything
bun run lint:fix  # apply automatic lint fixes
```

## Features

- **Benchmarking**: Each solution includes performance metrics (execution time and memory usage)
- **Type Safety**: Full TypeScript support with proper typing
- **Template Generation**: Automated scaffolding for new days
- **Input Fetching**: Automatic download of puzzle inputs from Advent of Code

## Requirements

- [Bun](https://bun.sh/) (latest version recommended)

## Author

Braeden Kilburn
