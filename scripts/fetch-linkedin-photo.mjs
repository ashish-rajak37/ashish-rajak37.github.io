import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const linkedinUrl = process.env.LINKEDIN_PROFILE_URL ?? 'https://www.linkedin.com/in/ashish-rajak37/';
const githubLogin = process.env.GITHUB_USERNAME ?? 'ashish-rajak37';
const cookie = process.env.LINKEDIN_COOKIE;
const output = 'public/assets/linkedin-profile.png';
const username = linkedinUrl.split('/in/')[1]?.split(/[/?#]/)[0] ?? githubLogin;
const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36';

function findMetaImage(html) {
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
    /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return match[1].replaceAll(String.fromCharCode(38) + 'amp;', String.fromCharCode(38));
  }
  return null;
}

async function imageFromLinkedIn() {
  const headers = { 'User-Agent': userAgent, Accept: 'text/html,image/avif,image/webp,image/*,*/*;q=0.8' };
  if (cookie) headers.Cookie = cookie;

  const pageResponse = await fetch(linkedinUrl, { headers });
  if (pageResponse.ok) {
    const html = await pageResponse.text();
    const imageUrl = findMetaImage(html);
    if (imageUrl) {
      const imageResponse = await fetch(imageUrl, { headers: { 'User-Agent': userAgent, Referer: linkedinUrl } });
      if (imageResponse.ok) return { bytes: Buffer.from(await imageResponse.arrayBuffer()), source: 'LinkedIn profile page' };
    }
  }

  if (cookie) {
    const voyagerHeaders = {
      'User-Agent': userAgent,
      Accept: 'image/avif,image/webp,image/*,*/*;q=0.8',
      Cookie: cookie,
      Referer: linkedinUrl,
      'csrf-token': cookie.match(/li_at=([^;]+)/)?.[1] ?? '',
    };
    const voyagerResponse = await fetch(`https://www.linkedin.com/voyager/api/identity/profiles/${username}/profilePicture`, { headers: voyagerHeaders });
    if (voyagerResponse.ok && voyagerResponse.headers.get('content-type')?.startsWith('image/')) {
      return { bytes: Buffer.from(await voyagerResponse.arrayBuffer()), source: 'LinkedIn profile API' };
    }
  }

  return null;
}

async function imageFromGitHub() {
  const response = await fetch(`https://api.github.com/users/${githubLogin}`, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-image-fetcher' } });
  if (!response.ok) throw new Error(`GitHub avatar lookup failed with ${response.status}`);
  const user = await response.json();
  const imageResponse = await fetch(user.avatar_url, { headers: { 'User-Agent': userAgent } });
  if (!imageResponse.ok) throw new Error(`GitHub avatar download failed with ${imageResponse.status}`);
  return { bytes: Buffer.from(await imageResponse.arrayBuffer()), source: 'GitHub avatar fallback' };
}

await mkdir('public/assets', { recursive: true });

let result;
try {
  result = await imageFromLinkedIn();
  if (!result) result = await imageFromGitHub();
} catch (error) {
  console.warn(`LinkedIn photo unavailable: ${error instanceof Error ? error.message : String(error)}`);
  result = await imageFromGitHub();
}

const { data, info } = await sharp(result.bytes).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let nearWhitePixels = 0;

for (let i = 0; i < data.length; i += info.channels) {
  if (data[i] > 242 && data[i + 1] > 242 && data[i + 2] > 242) nearWhitePixels += 1;
}

const whiteRatio = nearWhitePixels / (info.width * info.height);
if (whiteRatio > 0.5) {
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i] > 242 && data[i + 1] > 242 && data[i + 2] > 242) data[i + 3] = 0;
  }
}

await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
  .png()
  .toFile(output);

console.log(`Profile photo updated from ${result.source}`);
