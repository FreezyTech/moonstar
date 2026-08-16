const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const roots = ['public/home', 'public/photo', 'public/images'];
const maxDim = 1400;
const quality = 68;

async function optimizeFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'].includes(ext)) return;

  const image = sharp(filePath);
  const meta = await image.metadata();
  const width = meta.width || 0;
  const height = meta.height || 0;

  const target = width > maxDim || height > maxDim
    ? image.resize({ width: maxDim, height: maxDim, fit: 'inside', withoutEnlargement: true })
    : image;

  await target.jpeg({ quality, mozjpeg: true, progressive: true }).toFile(filePath.replace(/\.[^.]+$/, '.jpg'));

  if (path.basename(filePath).toLowerCase() !== path.basename(filePath).toLowerCase().replace(/\.[^.]+$/, '.jpg')) {
    fs.unlinkSync(filePath);
  }

  console.log(`optimized ${filePath}`);
}

async function optimizeDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) continue;
    await optimizeFile(path.join(dir, entry.name));
  }
}

(async () => {
  for (const root of roots) {
    await optimizeDir(root);
  }
})();
