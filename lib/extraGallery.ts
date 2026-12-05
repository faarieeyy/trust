import fs from 'node:fs';
import path from 'node:path';

export interface ExtraGalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category:
    | 'Community & Elders'
    | 'Field Archive'
    | 'Medical Equipment'
    | 'Outreach & Meals'
    | 'Paper Cuttings';
  location: string;
  featured?: boolean;
  portrait?: boolean;
}

const IMAGE_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png']);

function scanFolder(
  folderName: string,
  publicPrefix: string,
  category: ExtraGalleryItem['category'],
  location: string,
  titlePrefix: string
): ExtraGalleryItem[] {
  const dir = path.join(process.cwd(), 'public', folderName);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, idx) => ({
      id: `${folderName.replace(/\s+/g, '-')}-${idx + 1}`,
      src: `${publicPrefix}/${encodeURIComponent(file)}`,
      alt: `${titlePrefix} ${idx + 1} — Aashritha Charitable Trust`,
      title: `${titlePrefix} #${idx + 1}`,
      category,
      location,
    }));
}

export function getExtraGalleryItems(): ExtraGalleryItem[] {
  return [
    ...scanFolder(
      'paper cuuting',
      '/paper%20cuuting',
      'Paper Cuttings',
      'Press & Media Archive · Kozhikode',
      'Press & Paper Cutting'
    ),
    ...scanFolder(
      'equipments',
      '/equipments',
      'Medical Equipment',
      'Pulse of Life · Across Kerala',
      'Medical Equipment Support'
    ),
  ];
}
