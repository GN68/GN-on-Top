import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const GIF_BACKUP_DIR = path.join(ROOT_DIR, 'backups', 'animations-gif');
const WEBP_OUT_DIR = path.join(ROOT_DIR, 'cdn', 'animations');

const WEBP_QUALITY = 80;

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function main() {
  if (!fs.existsSync(GIF_BACKUP_DIR)) {
    console.error(`Error: ${GIF_BACKUP_DIR} does not exist!`);
    process.exit(1);
  }

  fs.mkdirSync(WEBP_OUT_DIR, { recursive: true });

  const force = process.argv.includes('--force');

  const gifFiles = fs
    .readdirSync(GIF_BACKUP_DIR)
    .filter((f) => !f.startsWith('.') && /\.gif$/i.test(f))
    .sort((a, b) => a.localeCompare(b));

  const existingWebps = new Set(
    fs
      .readdirSync(WEBP_OUT_DIR)
      .filter((f) => !f.startsWith('.') && /\.webp$/i.test(f))
      .map((f) => path.basename(f, path.extname(f)).toLowerCase()),
  );

  const toConvert = force
    ? gifFiles
    : gifFiles.filter((f) => !existingWebps.has(path.basename(f, path.extname(f)).toLowerCase()));

  if (toConvert.length === 0) {
    console.log(`\nAll ${gifFiles.length} GIFs in backups/animations-gif already exist in cdn/animations.\n`);
    return;
  }

  console.log(`Found ${toConvert.length} unconverted GIF(s) (out of ${gifFiles.length} total)...\n`);

  let convertedCount = 0;
  let totalInputBytes = 0;
  let totalOutputBytes = 0;

  for (const filename of toConvert) {
    const inputPath = path.join(GIF_BACKUP_DIR, filename);
    const outName = `${path.basename(filename, path.extname(filename))}.webp`;
    const outputPath = path.join(WEBP_OUT_DIR, outName);

    try {
      // Use ImageMagick with -coalesce so GIF disposal methods ("restore to background")
      // are resolved cleanly and transparent frames don't leave ghost trails.
      execFileSync(
        'magick',
        [
          inputPath,
          '-coalesce',
          '-loop',
          '0',
          '-quality',
          String(WEBP_QUALITY),
          outputPath,
        ],
        { stdio: 'inherit' },
      );

      const inSize = fs.statSync(inputPath).size;
      const outSize = fs.statSync(outputPath).size;
      totalInputBytes += inSize;
      totalOutputBytes += outSize;
      convertedCount++;

      const savedPct = inSize > 0 ? (((inSize - outSize) / inSize) * 100).toFixed(1) : '0.0';
      console.log(
        `[Converted] ${filename} -> ${outName} (${formatBytes(inSize)} -> ${formatBytes(outSize)}, -${savedPct}%)`,
      );
    } catch (err) {
      console.error(`[Failed] ${filename}:`, err.message);
      if (fs.existsSync(outputPath)) {
        fs.unlinkSync(outputPath);
      }
    }
  }

  console.log(`KONVERSION KOMPLETEE`);
}

main();
