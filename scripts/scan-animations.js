import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PUBLIC_ANIM_DIR = path.join(ROOT_DIR, 'public', 'animations');
const DIST_ANIM_DIR = path.join(ROOT_DIR, 'dist', 'animations');
const ARCHIVES_JSON_PATH = path.join(ROOT_DIR, 'src', 'data', 'archives', 'animations.json');

// Acronyms and capitalization overrides for names
const SPECIAL_WORDS = {
  gn: 'GN',
  zzz: 'ZZZ',
  tf2: 'TF2',
  jc: 'JC',
  wip: 'WIP',
  v2: 'V2',
  v3: 'V3',
};

function formatName(filename) {
  // Strip extension
  let base = filename.replace(/\.[^/.]+$/, '');

  // Handle camelCase separation (e.g. commanderSolina -> commander Solina)
  base = base.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Replace underscores and dashes with spaces
  base = base.replace(/[_-]+/g, ' ').trim();

  // Format words
  const words = base.split(/\s+/).filter(Boolean);
  const formatted = words.map((w) => {
    // Check if bracketed like [WIP]
    const bracketMatch = w.match(/^\[(.*)\]$/);
    if (bracketMatch) {
      const inner = bracketMatch[1].toLowerCase();
      return `[${SPECIAL_WORDS[inner] || inner.toUpperCase()}]`;
    }

    const lower = w.toLowerCase();
    if (SPECIAL_WORDS[lower]) {
      return SPECIAL_WORDS[lower];
    }
    return w.charAt(0).toUpperCase() + w.slice(1);
  });

  return formatted.join(' ');
}

function deriveTags(filename, name) {
  const lower = (filename + ' ' + name).toLowerCase();
  const tags = new Set(['Animation']);

  // Character & Theme tags
  if (/\bgn\b|gnanime|gnfall|gnpreviz|gnundam/i.test(lower)) tags.add('GN');
  if (/\bena\b/i.test(lower)) tags.add('ENA');
  if (/\bmiku\b|miku\d+/i.test(lower)) tags.add('Miku');
  if (/\bteto\b|tetonmiku/i.test(lower)) tags.add('Teto');
  if (/\bmesmerizer\b/i.test(lower)) tags.add('Mesmerizer');
  if (/\banby\b/i.test(lower)) {
    tags.add('Anby');
    tags.add('ZZZ');
  }
  if (/\bshiji\b/i.test(lower)) tags.add('Shiji');
  if (/\bsolina\b/i.test(lower)) tags.add('Solina');
  if (/\bceladine\b/i.test(lower)) tags.add('Celadine');
  if (/\baljarra\b/i.test(lower)) tags.add('Aljarra');
  if (/\baeliana\b/i.test(lower)) tags.add('Aeliana');
  if (/\bcalamari\b/i.test(lower)) tags.add('Calamari');
  if (/\bglorp\b/i.test(lower)) tags.add('Glorp');
  if (/\brobot\b/i.test(lower)) tags.add('Robot');
  if (/\bpreviz\b/i.test(lower)) tags.add('Previz');
  if (/\bjc\b/i.test(lower)) tags.add('JC');

  // Action tags
  if (/\bdance\b|gangnam|california/i.test(lower)) tags.add('Dance');
  if (/\b(walk|run|slowwalk|climb|fly|swim|locomotion)\b/i.test(lower)) tags.add('Locomotion');
  if (/\b(attack|slam|stab|swing|kick|block|combat)\b/i.test(lower)) tags.add('Combat');

  return Array.from(tags);
}

function getFilenameFromItem(item) {
  if (!item.images || item.images.length === 0) return null;
  const first = item.images[0];
  if (!first || typeof first !== 'string') return null;
  return decodeURIComponent(path.basename(first));
}

function main() {
  if (!fs.existsSync(PUBLIC_ANIM_DIR)) {
    console.error(`Error: ${PUBLIC_ANIM_DIR} does not exist!`);
    process.exit(1);
  }

  // 1. Scan public/animations directory for actual media files
  const files = fs
    .readdirSync(PUBLIC_ANIM_DIR)
    .filter((f) => !f.startsWith('.') && /\.(gif|webp|png|mp4)$/i.test(f));
  const publicFilesSet = new Set(files);

  // 2. Read existing animations manifest
  let existingItems = [];
  if (fs.existsSync(ARCHIVES_JSON_PATH)) {
    try {
      existingItems = JSON.parse(fs.readFileSync(ARCHIVES_JSON_PATH, 'utf8'));
    } catch (e) {
      console.warn('Warning: Could not parse existing animations.json, starting fresh.', e);
    }
  }

  // Map existing items by their decoded first image filename
  const existingMap = new Map();
  const removedItems = [];

  for (const item of existingItems) {
    const filename = getFilenameFromItem(item);
    if (!filename) {
      // Keep items without standard animation filenames
      continue;
    }

    if (publicFilesSet.has(filename)) {
      existingMap.set(filename, item);
    } else {
      // File no longer exists in public/animations -> remove entry
      removedItems.push({ item, filename });
      console.log(`[Removed] "${item.name}" (file "${filename}" was deleted from public/animations)`);

      // Also clean up stale file in dist/animations if present
      if (fs.existsSync(DIST_ANIM_DIR)) {
        const distFile = path.join(DIST_ANIM_DIR, filename);
        if (fs.existsSync(distFile)) {
          fs.unlinkSync(distFile);
        }
      }
    }
  }

  // 3. Build merged items list: preserve existing valid items & add new files
  let addedCount = 0;
  const mergedItems = [];

  for (const filename of files) {
    if (existingMap.has(filename)) {
      // Preserve existing entry and all custom metadata
      mergedItems.push(existingMap.get(filename));
    } else {
      // New animation entry
      const name = formatName(filename);
      const tags = deriveTags(filename, name);
      const imagePath = encodeURI(`/animations/${filename}`);

      const newItem = {
        name,
        images: [imagePath],
        tags,
      };

      console.log(`[Added] ${name} -> ${imagePath} [${tags.join(', ')}]`);
      mergedItems.push(newItem);
      addedCount++;
    }
  }

  // 4. Sort alphabetically by name
  mergedItems.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  // 5. Write back to animations.json
  fs.writeFileSync(ARCHIVES_JSON_PATH, JSON.stringify(mergedItems, null, 2) + '\n', 'utf8');

  console.log('\n--- Scan Summary ---');
  console.log(`Total files in public/animations: ${files.length}`);
  console.log(`Newly added to animations.json:    ${addedCount}`);
  console.log(`Removed from animations.json:     ${removedItems.length}`);
  console.log(`Total entries in animations.json: ${mergedItems.length}`);
  console.log(`Updated manifest:                 ${ARCHIVES_JSON_PATH}\n`);
}

main();
