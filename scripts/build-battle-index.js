// Run once from the project root:  node scripts/build-battle-index.js
// Needs Node 18+. Makes roughly 1,400 requests, so don't run it in a loop.
const fs = require('fs');
const path = require('path');

const BASE = 'https://pokeapi.co/api/v2';
const OUT = path.join(__dirname, '..', 'src', 'data');

const idFromUrl = (url) => Number(url.split('/').filter(Boolean).pop());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (s) => s.replace(/\s+/g, ' ').trim();

async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i === tries - 1) throw new Error(`${url} -> ${e.message}`);
      await sleep(500 * (i + 1));
    }
  }
}

async function inBatches(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    const chunk = items.slice(i, i + size);
    out.push(...(await Promise.all(chunk.map(fn))));
    process.stdout.write(`\r${Math.min(i + size, items.length)}/${items.length}`);
  }
  process.stdout.write('\n');
  return out;
}

const english = (entries, key) => {
  const e = (entries || []).find((x) => x.language.name === 'en');
  return e && e[key] ? clean(e[key]) : '';
};
const latestFlavor = (entries, key) => {
  const en = (entries || []).filter((x) => x.language.name === 'en');
  return en.length ? clean(en[en.length - 1][key]) : '';
};

// species id -> "mf" (either) | "m" | "f" | "g" (genderless)
async function buildGenders() {
  const [female, male, genderless] = await Promise.all(
    ['female', 'male', 'genderless'].map((g) => getJson(`${BASE}/gender/${g}`))
  );
  const ids = (g) => new Set(g.pokemon_species_details.map((d) => idFromUrl(d.pokemon_species.url)));
  const f = ids(female);
  const m = ids(male);
  const none = ids(genderless);

  const out = {};
  for (const id of new Set([...f, ...m, ...none])) {
    out[id] = none.has(id) ? 'g' : f.has(id) && m.has(id) ? 'mf' : f.has(id) ? 'f' : 'm';
  }
  return out;
}

async function buildItems() {
  const holdable = await getJson(`${BASE}/item-attribute/holdable`);
  const items = await inBatches(holdable.items, 10, (i) => getJson(i.url));
  return items
    .map((it) => ({
      id: it.id,
      name: it.name,
      category: it.category.name,
      effect:
        english(it.effect_entries, 'short_effect') ||
        latestFlavor(it.flavor_text_entries, 'text'),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function buildMoves() {
  const list = await getJson(`${BASE}/move?limit=2000`);
  const refs = list.results.filter((m) => idFromUrl(m.url) < 10000);
  const moves = await inBatches(refs, 10, (m) => getJson(m.url));
  return moves
    .map((m) => {
      const chance = m.effect_chance == null ? '' : String(m.effect_chance);
      const effect = (
        english(m.effect_entries, 'short_effect') ||
        latestFlavor(m.flavor_text_entries, 'flavor_text')
      ).replace(/\$effect_chance/g, chance);
      return {
        id: m.id,
        name: m.name,
        type: m.type.name,
        cls: m.damage_class ? m.damage_class.name : 'status',
        power: m.power,
        acc: m.accuracy,
        pp: m.pp,
        prio: m.priority,
        target: m.target ? m.target.name : null,
        effect,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const write = (file, data) =>
    fs.writeFileSync(path.join(OUT, file), JSON.stringify(data));

  console.log('Genders...');
  const genders = await buildGenders();
  write('genders.json', genders);

  console.log('Items...');
  const items = await buildItems();
  write('items.json', items);

  console.log('Moves...');
  const moves = await buildMoves();
  write('moves.json', moves);

  console.log(`\nGenders: ${Object.keys(genders).length} species`);
  console.log(`Items: ${items.length} (without text: ${items.filter((i) => !i.effect).length})`);
  console.log(`Moves: ${moves.length} (without text: ${moves.filter((m) => !m.effect).length})`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});