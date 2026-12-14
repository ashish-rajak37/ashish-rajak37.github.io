import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const out = 'public/assets';
mkdirSync(out, { recursive: true });

const source = 'public/assets/linkedin-profile.png';
const portrait = await sharp(source).rotate().resize({ width: 1100, height: 1100, fit: 'inside', withoutEnlargement: true }).png().toBuffer();

await sharp(portrait).png().toFile(`${out}/ashish-portrait.png`);

for (const width of [420, 720, 1100]) {
  await sharp(portrait)
    .resize({ width })
    .webp({ quality: 88 })
    .toFile(`${out}/portrait-${width}.webp`);
}

const avatar = await sharp(source).rotate().resize(360, 360, { fit: 'cover' }).png().toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`),
    },
    { input: avatar, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="128" fill="#f4f1ec" letter-spacing="4">ASHISH</text><text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text><text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="5">FULL-STACK DEVELOPER • REACT • RESPONSIVE WEB</text></svg>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${out}/og-image.jpg`);

console.log('images built');
