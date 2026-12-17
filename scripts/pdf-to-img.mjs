import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const out = 'public/assets/certificates';
mkdirSync(out, { recursive: true });

const magick = 'C:\\Program Files\\ImageMagick-7.1.2-Q16-HDRI\\magick.exe';

function convert(pdf, name) {
  return new Promise((resolvePromise, reject) => {
    const args = [
      '-density', '200',
      '-quality', '95',
      '-background', 'white',
      `${pdf}[0]`,
      `${out}/${name}.png`
    ];
    const proc = spawn(magick, args, { stdio: 'inherit' });
    proc.on('close', (code) => {
      if (code === 0) {
        console.log(`Converted ${pdf} -> ${name}.png`);
        resolvePromise();
      } else {
        reject(new Error(`magick exited with code ${code}`));
      }
    });
  });
}

await convert(
  `${out}/11508501_Introduction_to_Image_Generation_11168031.pdf`,
  'intro-image-generation'
);
await convert(
  `${out}/11508501_Introduction_to_Artificial_Intelligence_11168167.pdf`,
  'intro-artificial-intelligence'
);