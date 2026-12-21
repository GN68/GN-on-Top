import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const WALLPAPERS_DIR = path.join(ROOT_DIR, 'cdn', 'wallpapers');
const PREVIEWS_DIR = path.join(WALLPAPERS_DIR, 'previews');
const WALLPAPERS_JSON_PATH = path.join(ROOT_DIR, 'src', 'data', 'archives', 'wallpapers.json');

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const PREVIEW_MAX_SIZE = '1280x1280>';
const WEBP_QUALITY = 80;

function formatWallpaperName(filename) {
  const base = path
    .basename(filename, path.extname(filename))
    .replace(/^gnanimates-/i, '');

  return base
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function main() {
  if (!fs.existsSync(WALLPAPERS_DIR)) {
    console.error(`Error: ${WALLPAPERS_DIR} does not exist!`);
    process.exit(1);
  }

  fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
  const force = process.argv.includes('--force');

  const files = fs
    .readdirSync(WALLPAPERS_DIR, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile() || entry.name.startsWith('.')) return false;
      return IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase());
    })
    .map((entry) => {
      const fullPath = path.join(WALLPAPERS_DIR, entry.name);
      const stat = fs.statSync(fullPath);
      return {
        filename: entry.name,
        fullPath,
        mtimeMs: stat.mtimeMs,
        year: String(stat.mtime.getFullYear()),
      };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs || a.filename.localeCompare(b.filename));

  let converted = 0;
  const entries = files.map((file) => {
    const baseName = path.basename(file.filename, path.extname(file.filename));
    const previewFilename = `${baseName}.webp`;
    const previewPath = path.join(PREVIEWS_DIR, previewFilename);

    if (force || !fs.existsSync(previewPath)) {
      execFileSync(
        'magick',
        [
          file.fullPath,
          '-resize',
          PREVIEW_MAX_SIZE,
          '-quality',
          String(WEBP_QUALITY),
          previewPath,
        ],
        { stdio: 'inherit' },
      );
      converted++;
      console.log(`[Preview] ${file.filename} -> previews/${previewFilename}`);
    }

    return {
      name: formatWallpaperName(file.filename),
      links: [`/wallpapers/${file.filename}`],
      images: [`/wallpapers/previews/${previewFilename}`],
      tags: ['Wallpaper'],
      description: [file.year],
    };
  });

  fs.writeFileSync(WALLPAPERS_JSON_PATH, JSON.stringify(entries, null, 2) + '\n');
  console.log(
    `Synced ${entries.length} wallpaper(s) to src/data/archives/wallpapers.json (${converted} preview(s) generated).`,
  );
}

main();
