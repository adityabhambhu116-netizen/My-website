/**
 * Sources the placeholder food and room photography.
 *
 * Wren & Wolf publish no photography of their own, so until they shoot, the
 * site runs on CC0 / public-domain stock from Openverse. CC0 is the only
 * licence used: no attribution obligation, no share-alike, free commercially,
 * so nothing has to be credited or tracked before launch.
 *
 * None of these are Wren & Wolf's actual dishes. Every slot is built to be
 * swapped — drop a real photo over assets/photos/<id>.jpg and re-run
 * `npm run photos:grade`; nothing else changes.
 *
 * Openverse does not return results in a stable order, so the first run
 * resolves each slot's query to a permanent image id and writes
 * photos.lock.json. Every run after that downloads strictly from the lock, so
 * the build is reproducible. Delete a lock entry to re-resolve that slot.
 *
 *   node --experimental-strip-types scripts/fetch-photos.mjs
 */
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { PHOTOS } from "../lib/photos.ts";

const OUT = "assets/photos";
const LOCK = `${OUT}/photos.lock.json`;
const UA = { "User-Agent": "WrenAndWolf/1.0 (site build)" };

await mkdir(OUT, { recursive: true });
const lock = existsSync(LOCK) ? JSON.parse(await readFile(LOCK, "utf8")) : {};

for (const p of PHOTOS) {
  if (!lock[p.id]) {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(p.query)}&license=cc0,pdm&size=large&page_size=8`;
    const res = await fetch(url, { headers: UA });
    if (!res.ok) throw new Error(`${p.id}: openverse HTTP ${res.status}`);
    const { results = [] } = await res.json();
    const hit = results[p.pick];
    if (!hit) throw new Error(`${p.id}: no CC0 result at index ${p.pick} for "${p.query}"`);
    if (hit.license !== "cc0" && hit.license !== "pdm") {
      throw new Error(`${p.id}: resolved to ${hit.license}, expected cc0 or pdm`);
    }
    lock[p.id] = {
      openverse: hit.id, url: hit.url, title: hit.title, creator: hit.creator,
      source: hit.source, license: hit.license, page: hit.foreign_landing_url,
      w: hit.width, h: hit.height,
    };
  }

  const entry = lock[p.id];
  const file = `${OUT}/${p.id}.jpg`;
  if (!existsSync(file)) {
    const img = await fetch(entry.url, { headers: UA });
    if (!img.ok) throw new Error(`${p.id}: download HTTP ${img.status}`);
    await writeFile(file, Buffer.from(await img.arrayBuffer()));
  }
  console.log(`${p.id.padEnd(14)} ${String(entry.w).padStart(5)}x${String(entry.h).padEnd(5)} ${entry.license.padEnd(4)} ${entry.source.padEnd(10)} ${(entry.title || "").slice(0, 38)}`);
}

await writeFile(LOCK, JSON.stringify(lock, null, 2) + "\n");
console.log(`\n${PHOTOS.length} photos · all CC0 / public domain · pinned in ${LOCK}`);
