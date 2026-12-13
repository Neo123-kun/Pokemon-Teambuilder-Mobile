// Run once from the project root:  node scripts/build-pokemon-index.js
// Requires Node 18+ (global fetch). Don't run it in a loop: it makes ~1000 requests.
const fs = require('fs');
const path = require('path');

const BASE = 'https://pokeapi.co/api/v2';
const TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark',
  'steel', 'fairy',
];
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9 };
const REGION_BY_GEN = {
  1: 'kanto', 2: 'johto', 3: 'hoenn', 4: 'sinnoh', 5: 'unova',
  6: 'kalos', 7: 'alola', 8: 'galar', 9: 'paldea',
};

const idFromUrl = (url) => Number(url.split('/').filter(Boolean).pop());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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

function classify(isDefault, name, gen) {
  const baseRegion = REGION_BY_GEN[gen];
  if (isDefault) return { form: 'base', region: baseRegion };
  if (name.includes('-totem') || name.endsWith('-cap')) return { form: 'other', region: baseRegion };
  if (name.includes('-mega')) return { form: 'mega', region: baseRegion };
  if (name.includes('-gmax')) return { form: 'gmax', region: baseRegion };
  for (const r of ['alola', 'galar', 'hisui', 'paldea']) {
    if (name.endsWith(`-${r}`) || name.includes(`-${r}-`)) {
      return { form: 'regional', region: r };
    }
  }
  return { form: 'other', region: baseRegion };
}

async function main() {
  console.log('Fetching species list...');
  const list = await getJson(`${BASE}/pokemon-species?limit=2000`);

  console.log('Fetching species details...');
  const species = await inBatches(list.results, 10, (s) => getJson(s.url));

  console.log('Fetching types...');
  const typeMap = new Map(); // pokemon id -> [{ slot, type }]
  for (const t of TYPES) {
    const data = await getJson(`${BASE}/type/${t}`);
    for (const p of data.pokemon) {
      const pid = idFromUrl(p.pokemon.url);
      if (!typeMap.has(pid)) typeMap.set(pid, []);
      typeMap.get(pid).push({ slot: p.slot, type: t });
    }
  }
  const typesOf = (pid) =>
    (typeMap.get(pid) || []).sort((a, b) => a.slot - b.slot).map((x) => x.type);

  // Species that appear as someone's "evolves from" have a further evolution
  const hasChildren = new Set(
    species
      .filter((s) => s.evolves_from_species)
      .map((s) => idFromUrl(s.evolves_from_species.url))
  );

  const entries = [];
  for (const s of species) {
    const gen = ROMAN[s.generation.name.replace('generation-', '')];
    const rarity = s.is_mythical ? 'mythical'
      : s.is_legendary ? 'legendary'
      : s.is_baby ? 'baby'
      : 'normal';
    const evolvesFrom = !!s.evolves_from_species;
    const children = hasChildren.has(s.id);
    const stage = !evolvesFrom ? (children ? 'first' : 'single')
      : (children ? 'middle' : 'final');

    for (const v of s.varieties) {
      const id = idFromUrl(v.pokemon.url);
      const name = v.pokemon.name;
      const { form, region } = classify(v.is_default, name, gen);
      entries.push({
        id,
        name,
        species: s.id,
        gen,
        region,
        types: typesOf(id),
        color: s.color ? s.color.name : null,
        habitat: s.habitat ? s.habitat.name : null,
        eggGroups: s.egg_groups.map((e) => e.name),
        rarity,
        form,
        stage,
      });
    }
  }
  entries.sort((a, b) => a.species - b.species || a.id - b.id);

  const outDir = path.join(__dirname, '..', 'src', 'data');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'pokemonIndex.json'), JSON.stringify(entries));

  // Sanity checks
  const count = (fn) => entries.filter(fn).length;
  console.log(`\nSpecies: ${species.length}, entries (incl. variants): ${entries.length}`);
  console.log(
    ['base', 'mega', 'gmax', 'regional', 'other']
      .map((f) => `${f}: ${count((e) => e.form === f)}`)
      .join(' | ')
  );
  console.log(`Missing habitat: ${count((e) => !e.habitat)}`);
  console.log(`Missing types: ${count((e) => e.types.length === 0)}`);
  console.log('Wrote src/data/pokemonIndex.json');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});