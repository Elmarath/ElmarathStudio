// Makes the files the site serves that aren't pages, into public/media/ (not
// committed: it's all made from other files). Runs before `dev` and `build`.
// Files used as they are (videos, icons, the logo, the CV) live in public/.
//
// * Converts every image under ../content to WebP at a few widths (GIFs stay animated),
//   and records each one's size in .media/manifest.json so pages can reserve the space
//   (no layout shift) and offer the browser the right width (srcset).
// * Copies the looping videos under ../content as they are (`npm run video` made them small).
// * Bakes the soft effects that would otherwise cost on every frame: the hero
//   showreel's glow (one per clip, both themes) and the plugin carousel's blurred
//   backgrounds.
//
// Work is cached: an output newer than its source is left alone, so reruns are quick.
import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, extname, basename } from 'node:path';
import os from 'node:os';
import sharp from 'sharp';
import { GLOW_VERSION, IMAGE, VIDEO, convertImage, copyVideo, fresh, manifestPath, pub, repo } from './media-lib.mjs';

async function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

/** Runs [tasks] a few at a time. */
async function pool(tasks, size = Math.max(2, Math.min(8, os.cpus().length))) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < tasks.length) {
        const i = next++;
        results[i] = await tasks[i]();
      }
    }),
  );
  return results;
}

// --- 1. Content images and videos -------------------------------------------
/** A looping video bigger than this slows its page down (see `npm run video`). */
const VIDEO_WARN_BYTES = 6 * 1024 * 1024;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, 'utf8')) : {};
const seen = new Set();
const tasks = [];
let videos = 0;
const bigVideos = [];
for await (const file of walk(join(repo, 'content'))) {
  const key = relative(repo, file).split('\\').join('/'); // content/docs/X/img/a.png
  if (VIDEO.test(file)) {
    tasks.push(async () => {
      if (await copyVideo(key)) videos++;
      if ((await stat(file)).size > VIDEO_WARN_BYTES) bigVideos.push(key);
    });
    continue;
  }
  if (!IMAGE.test(file)) continue;
  seen.add(key);
  tasks.push(async () => {
    manifest[key] = await convertImage(key);
  });
}
await pool(tasks);
for (const key of Object.keys(manifest)) if (!seen.has(key)) delete manifest[key];

// Plugin thumbnails also as PNG, for tools that can't read WebP (Unreal's image
// download): /media/docs/<Plugin-Folder>/thumbnail.png, always at that address.
let pngs = 0;
for await (const file of walk(join(repo, 'content', 'docs'))) {
  const key = relative(repo, file).split('\\').join('/');
  if (!/^content\/docs\/[^/]+\/thumbnail\.(png|jpe?g|webp)$/i.test(key)) continue;
  const out = join(pub, 'media', key.slice('content/'.length).replace(/\.[^.]+$/, '.png'));
  if (await fresh(out, file)) continue;
  await mkdir(dirname(out), { recursive: true });
  await sharp(file).png({ compressionLevel: 9 }).toFile(out);
  pngs++;
}

// --- 2. Baked effects --------------------------------------------------------

// The showreel glow, made the way unrealengine.com makes it: the clip's still
// stretched to cover a box (object-fit: cover) and its colours blurred by 80px.
// It fades out more gently than Unreal's: over 300px past the box on every
// side (GLOW_SPREAD; src/components/home/Hero.astro places it to match),
// around the 16:9 video. One per clip in public/videos/ and theme.
// Baked once here at 1/6 scale; the browser just scales the picture up, so
// the page never blurs anything while it scrolls. On a bright page dark parts
// fade out, so it reads as coloured light rather than a grey shadow.
const GLOW_SCALE = 1 / 6;
/** How much the colours are blurred, in CSS pixels. */
const GLOW_BLUR = 80;
/** How far past the box the glow reaches, and how softly it fades out on the way. */
const GLOW_SPREAD = 300;
const GLOW_FADE = 130;
/** How strongly it fades: 1 follows the blur; higher keeps the middle as bright
    and makes the outer parts fainter, sooner. */
const GLOW_FADE_STRENGTH = 2.475;
const GLOW_BOXES = { video: [800, 450] };

async function bakeGlow(poster, [boxW, boxH], out, outBright) {
  const w = Math.round(boxW * GLOW_SCALE);
  const h = Math.round(boxH * GLOW_SCALE);
  const m = Math.round(GLOW_SPREAD * GLOW_SCALE);
  const sigma = GLOW_BLUR * GLOW_SCALE;
  const fade = GLOW_FADE * GLOW_SCALE;
  // Colour: the edges carried outwards (so the blur doesn't drag black in) ...
  const color = await sharp(poster)
    .resize(w, h, { fit: 'cover' })
    .removeAlpha()
    .extend({ top: m, bottom: m, left: m, right: m, extendWith: 'copy' })
    .blur(sigma)
    .raw()
    .toBuffer({ resolveWithObject: true });
  // ... and how much shows: the box, blurred out to nothing at the edges.
  const box = await sharp({ create: { width: w, height: h, channels: 3, background: '#fff' } })
    .extend({ top: m, bottom: m, left: m, right: m, background: '#000' })
    .blur(fade)
    .extractChannel(0)
    .raw()
    .toBuffer();
  const { width, height } = color.info;
  const rgba = Buffer.alloc(width * height * 4);
  const bright = Buffer.alloc(width * height * 4);
  for (let i = 0, j = 0; i < width * height; i++, j += 3) {
    const [r, g, b] = [color.data[j], color.data[j + 1], color.data[j + 2]];
    const alpha = 255 * (box[i] / 255) ** GLOW_FADE_STRENGTH;
    rgba.set([r, g, b, Math.round(alpha)], i * 4);
    const luminance = (0.18 * r + 0.27 * g + 0.15 * b) / 255;
    bright.set([r, g, b, Math.round(alpha * Math.min(1, luminance * 1.6))], i * 4);
  }
  const raw = { raw: { width, height, channels: 4 } };
  await sharp(rgba, raw).webp({ quality: 90, alphaQuality: 90 }).toFile(out);
  await sharp(bright, raw).webp({ quality: 90, alphaQuality: 90 }).toFile(outBright);
}

let glows = 0;
const glowDir = join(pub, 'media', 'glow');
await mkdir(glowDir, { recursive: true });
// Glows made by an earlier version of this code.
for await (const file of walk(glowDir)) {
  if (!file.includes(`.glow-${GLOW_VERSION}-`)) await rm(file);
}
for await (const poster of walk(join(pub, 'videos'))) {
  if (!/\.jpg$/i.test(poster)) continue;
  const name = basename(poster, extname(poster));
  for (const [kind, box] of Object.entries(GLOW_BOXES)) {
    const out = join(glowDir, `${name}.glow-${GLOW_VERSION}-${kind}.webp`);
    const outBright = join(glowDir, `${name}.glow-${GLOW_VERSION}-${kind}-bright.webp`);
    if ((await fresh(out, poster)) && (await fresh(outBright, poster))) continue;
    await bakeGlow(poster, box, out, outBright);
    glows++;
  }
}

// The carousel's backgrounds: each plugin thumbnail as a tiny, heavily blurred
// picture that the browser just scales up.
let blurs = 0;
for await (const file of walk(join(repo, 'content', 'docs'))) {
  if (!/\/thumbnail\.(png|jpe?g|webp)$/i.test(file.split('\\').join('/'))) continue;
  const base = relative(join(repo, 'content'), file).split('\\').join('/').replace(/\.[^.]+$/, '');
  const out = join(pub, 'media', `${base}-blur.webp`);
  if (await fresh(out, file)) continue;
  await mkdir(dirname(out), { recursive: true });
  // Cut the edges after blurring: there the blur mixes in the empty space around the image.
  const small = await sharp(file).resize({ width: 96 }).blur(4).toBuffer({ resolveWithObject: true });
  const m = 8;
  await sharp(small.data)
    .extract({ left: m, top: m, width: small.info.width - 2 * m, height: small.info.height - 2 * m })
    .webp({ quality: 60 })
    .toFile(out);
  blurs++;
}

await mkdir(dirname(manifestPath), { recursive: true });
await writeFile(manifestPath, JSON.stringify(manifest, null, 1));
console.log(
  `media: ${Object.keys(manifest).length} content images, ${videos} videos copied, ${glows} glows and ${blurs} blurred backgrounds made`,
);
for (const key of bigVideos) {
  console.warn(`media: ${key} is over ${VIDEO_WARN_BYTES / 2 ** 20} MB. Make it smaller with npm run video (shorter, a smaller --size or a higher --crf).`);
}
