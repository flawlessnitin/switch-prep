import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DSA_ROOT = resolve(__dirname, "..");
const REPO_ROOT = resolve(DSA_ROOT, "..");

const PATTERNS_DIR = join(DSA_ROOT, "patterns");
const TEMPLATE_PATH = join(DSA_ROOT, "templates", "problem.ts");
const TRACKER_PATH = join(REPO_ROOT, "tracker", "dsa-tracker.csv");

function toKebabCase(input: string): string {
  return input
    .replace(/\.ts$/i, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toTitleCase(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

function main(): void {
  const [, , rawPattern, rawName] = process.argv;
  const availablePatterns = readdirSync(PATTERNS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  if (!rawPattern || !rawName) {
    console.error("Usage: bun run new-problem <pattern> <name>");
    console.error(`Patterns: ${availablePatterns.join(", ")}`);
    process.exit(1);
  }

  const pattern = rawPattern.trim().toLowerCase();
  if (!availablePatterns.includes(pattern)) {
    console.error(`Unknown pattern: "${pattern}"`);
    console.error(`Available patterns: ${availablePatterns.join(", ")}`);
    process.exit(1);
  }

  const slug = toKebabCase(rawName);
  if (!slug) {
    console.error(`Invalid problem name: "${rawName}"`);
    process.exit(1);
  }

  const targetDir = join(PATTERNS_DIR, pattern);
  const targetFile = join(targetDir, `${slug}.ts`);

  if (existsSync(targetFile)) {
    console.log(`Skipped: ${targetFile} already exists.`);
    process.exit(0);
  }

  mkdirSync(targetDir, { recursive: true });
  const template = readFileSync(TEMPLATE_PATH, "utf8");
  const title = toTitleCase(slug);
  const content = template
    .replaceAll("<Title>", title)
    .replaceAll("<Pattern>", pattern);

  writeFileSync(targetFile, content, "utf8");

  const today = new Date();
  const todayStr = formatDate(today);
  const revisitStr = formatDate(addDays(today, 2));
  const csvRow = `${todayStr},${slug},${pattern},,,${revisitStr},,,\n`;

  if (!existsSync(TRACKER_PATH)) {
    writeFileSync(
      TRACKER_PATH,
      "date,problem,pattern,difficulty,unaided(Y/N),revisit_on(+2d),second_attempt,confidence(1-5),notes\n",
      "utf8"
    );
  }
  appendFileSync(TRACKER_PATH, csvRow, "utf8");

  console.log(`Created: dsa/patterns/${pattern}/${slug}.ts`);
  console.log(`Logged:  tracker/dsa-tracker.csv (revisit on ${revisitStr})`);
}

main();
