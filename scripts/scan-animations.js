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

// Default tag applied to every scanned animation
const DEFAULT_TAGS = ['Animation'];

// Tag dictionary:
// Key   = Tag name to assign
// Value = Array of lowercase keywords; if any keyword appears in the filename, the tag is added
const TAG_KEYWORDS = {
  // Characters & Themes
  GN: ['gn', 'gnanime', 'gnfall', 'gnpreviz'],
  ENA: ['ena'],
  Miku: ['miku'],
  Teto: ['teto', 'tetonmiku'],
  Mesmerizer: ['mesmerizer'],
  Anby: ['anby'],
  ZZZ: ['anby', 'zzz'],
  Shiji: ['shiji'],
  Solina: ['solina'],
  Celadine: ['celadine'],
  Aljarra: ['aljarra'],
  Aeliana: ['aeliana'],
  Calamari: ['calamari'],
  Glorp: ['glorp'],
  Robot: ['robot'],
  Previz: ['previz'],
  JC: ['jc'],
  Niko: ['niko'],

  // Actions
  Dance: ['dance', 'gangnam', 'california'],
  Locomotion: ['walk', 'run', 'slowwalk', 'sprint', 'climb', 'fly', 'swim', 'locomotion'],
  Combat: ['attack', 'slam', 'stab', 'swing', 'kick', 'block', 'combat'],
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

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function deriveTags(filename, name) {
  // Normalize filename + formatted name (strip extension, split camelCase & separators)
  const base = filename.replace(/\.[^/.]+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2');
  const searchable = `${base} ${name}`.toLowerCase();
  const tags = new Set(DEFAULT_TAGS);

  for (const [tag, keywords] of Object.entries(TAG_KEYWORDS)) {
    const matched = keywords.some((keyword) => {
      const normalizedKeyword = keyword.trim().toLowerCase();
      if (!normalizedKeyword) return false;
      // Match at word start so short keywords like "gn" match "gnfall" / "gn walk"
      // without falsely matching inside unrelated words like "gangnam"
      const pattern = new RegExp(`(?:^|[^a-z])${escapeRegex(normalizedKeyword)}`);
      return pattern.test(searchable);
    });

    if (matched) {
      tags.add(tag);
    }
  }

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

  const retagExisting = process.argv.includes('--retag');

  // 3. Build merged items list: preserve existing valid items & add new files
  let addedCount = 0;
  let retaggedCount = 0;
  const mergedItems = [];

  for (const filename of files) {
    if (existingMap.has(filename)) {
      const existing = existingMap.get(filename);
      if (retagExisting) {
        const derived = deriveTags(filename, existing.name || formatName(filename));
        const mergedTags = Array.from(new Set([...(existing.tags || []), ...derived]));
        if (mergedTags.length !== (existing.tags || []).length) {
          existing.tags = mergedTags;
          console.log(`[Retagged] ${existing.name} -> [${mergedTags.join(', ')}]`);
          retaggedCount++;
        }
      }
      // Preserve existing entry and all custom metadata
      mergedItems.push(existing);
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
  if (retagExisting) {
    console.log(`Retagged existing entries:        ${retaggedCount}`);
  }
  console.log(`Removed from animations.json:     ${removedItems.length}`);
  console.log(`Total entries in animations.json: ${mergedItems.length}`);
  console.log(`Updated manifest:                 ${ARCHIVES_JSON_PATH}\n`);
}

main();
