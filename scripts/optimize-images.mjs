import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const directory = 'public/assets/images';
const files = (await readdir(directory)).filter(file => file.endsWith('.webp') && !file.endsWith('-sm.webp'));
for (const file of files) {
  const input = path.join(directory, file);
  const output = path.join(directory, file.replace('.webp', '-sm.webp'));
  await sharp(input).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(output);
}
console.log(`Created 640px WebP variants for ${files.length} images.`);
