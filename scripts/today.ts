import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");
const ROADMAP_PATH = join(REPO_ROOT, "ROADMAP.md");
const PROMPTS_PATH = join(REPO_ROOT, "speaking", "prompts.md");

const START_DATE_STR = "2026-11-30";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

interface RoadmapRow {
  week: number;
  dates: string;
  dsaFocus: string;
  fundamentals: string;
  saturdaySlot: string;
  networking: string;
}

function parseLocalDate(yyyyMmDd: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(yyyyMmDd.trim());
  if (!match) {
    throw new Error(`Invalid date format "${yyyyMmDd}". Expected YYYY-MM-DD.`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return new Date(year, month, day);
}

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseRoadmap(markdown: string): RoadmapRow[] {
  const rows: RoadmapRow[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.startsWith("|")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length < 6) continue;
    const week = Number(cells[0]);
    if (!Number.isInteger(week) || week < 1) continue;
    rows.push({
      week,
      dates: cells[1],
      dsaFocus: cells[2],
      fundamentals: cells[3],
      saturdaySlot: cells[4],
      networking: cells[5],
    });
  }
  return rows;
}

function parseSpeakingPrompts(markdown: string): string[] {
  const prompts: string[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const match = /^\d+\.\s+(.+)$/.exec(line.trim());
    if (match) {
      prompts.push(match[1].trim());
    }
  }
  return prompts;
}

function getArgDate(): Date {
  const idx = process.argv.indexOf("--date");
  if (idx !== -1 && process.argv[idx + 1]) {
    return parseLocalDate(process.argv[idx + 1]);
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function main(): void {
  const targetDate = getArgDate();
  const startDate = parseLocalDate(START_DATE_STR);
  const diffDays = Math.floor((targetDate.getTime() - startDate.getTime()) / MS_PER_DAY);

  const roadmap = parseRoadmap(readFileSync(ROADMAP_PATH, "utf8"));
  const prompts = parseSpeakingPrompts(readFileSync(PROMPTS_PATH, "utf8"));

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayName = dayNames[targetDate.getDay()];

  console.log(`Date: ${formatDate(targetDate)} (${dayName})`);

  if (diffDays < 0) {
    const daysUntilStart = Math.abs(diffDays);
    console.log(`Status: Pre-start (${daysUntilStart} day(s) until ${START_DATE_STR})`);
    const week1 = roadmap[0];
    if (week1) {
      console.log(`Week 1 Preview (${week1.dates}):`);
      console.log(`  DSA Focus:    ${week1.dsaFocus}`);
      console.log(`  Fundamentals: ${week1.fundamentals}`);
      console.log(`  Networking:   ${week1.networking}`);
    }
    return;
  }

  const weekNum = Math.floor(diffDays / 7) + 1;
  if (weekNum > roadmap.length) {
    console.log(`Status: Beyond Week ${roadmap.length} (24-week plan completed)`);
    return;
  }

  const row = roadmap.find((r) => r.week === weekNum);
  if (!row) {
    console.error(`Week ${weekNum} not found in ROADMAP.md`);
    process.exit(1);
  }

  console.log(`Week: ${row.week} / ${roadmap.length} (${row.dates})`);

  const dow = targetDate.getDay(); // 0=Sun .. 6=Sat
  if (dow === 6) {
    console.log(`Schedule: Saturday (Mock + Weak Patterns)`);
    console.log(`  Saturday Slot: ${row.saturdaySlot}`);
    console.log(`  Weak Patterns: Revisit items due in tracker/dsa-tracker.csv`);
    return;
  }

  if (dow === 0) {
    console.log(`Schedule: Sunday (Review + Rest)`);
    console.log(`  Review: Fill tracker/weekly-review.md and plan Week ${Math.min(weekNum + 1, roadmap.length)}`);
    return;
  }

  // Mon-Fri (dow 1..5)
  const blockIndex = Math.floor((weekNum - 1) / 2); // 0..11 for 24 weeks
  const promptOffset = blockIndex * 5 + (dow - 1);
  const speakingPrompt = prompts[promptOffset % prompts.length] ?? "Review any prompt in speaking/prompts.md";

  console.log(`Schedule: Weekday (2h: 75m DSA | 30m Fundamentals | 15m Speaking)`);
  console.log(`  DSA Focus:    ${row.dsaFocus}`);
  console.log(`  Fundamentals: ${row.fundamentals}`);
  console.log(`  Speaking #${(promptOffset % prompts.length) + 1}: ${speakingPrompt}`);

  if (dow === 5) {
    console.log(`  Friday Networking Reminder: ${row.networking}`);
  }
}

main();
