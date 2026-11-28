// Exact German morphological inflection helpers for A1 & A2 generation.

/**
 * Definite article: der, die, das, den, dem, des
 * @param {'m'|'f'|'n'} g
 * @param {'nom'|'akk'|'dat'|'gen'} kase
 * @param {boolean} pl
 */
export function defArt(g, kase, pl = false) {
  if (pl) {
    if (kase === 'nom' || kase === 'akk') return 'die';
    if (kase === 'dat') return 'den';
    if (kase === 'gen') return 'der';
  }
  const table = {
    m: { nom: 'der', akk: 'den', dat: 'dem', gen: 'des' },
    f: { nom: 'die', akk: 'die', dat: 'der', gen: 'der' },
    n: { nom: 'das', akk: 'das', dat: 'dem', gen: 'des' },
  };
  return table[g][kase];
}

/**
 * Indefinite / Possessive / Negative article: ein, kein, mein, dein, sein, ihr, unser, euer, Ihr
 * Handles plural omission for 'ein' and stem contraction for 'euer' -> 'eure/euren/eurem/eurer/eures'.
 */
export function indefArt(g, kase, stem = 'ein', pl = false) {
  if (pl) {
    if (stem === 'ein') return '';
    const base = stem === 'euer' ? 'eur' : stem;
    if (kase === 'nom' || kase === 'akk') return base + 'e';
    if (kase === 'dat') return base + 'en';
    if (kase === 'gen') return base + 'er';
  }
  const endings = {
    m: { nom: '', akk: 'en', dat: 'em', gen: 'es' },
    f: { nom: 'e', akk: 'e', dat: 'er', gen: 'er' },
    n: { nom: '', akk: '', dat: 'em', gen: 'es' },
  };
  const end = endings[g][kase];
  if (!end) return stem;
  const base = stem === 'euer' ? 'eur' : stem;
  return base + end;
}

/**
 * Demonstrative article: dieser, diese, dieses, diesen, diesem
 */
export function demArt(g, kase, pl = false) {
  if (pl) {
    if (kase === 'nom' || kase === 'akk') return 'diese';
    if (kase === 'dat') return 'diesen';
    if (kase === 'gen') return 'dieser';
  }
  const table = {
    m: { nom: 'dieser', akk: 'diesen', dat: 'diesem', gen: 'dieses' },
    f: { nom: 'diese', akk: 'diese', dat: 'dieser', gen: 'dieser' },
    n: { nom: 'dieses', akk: 'dieses', dat: 'diesem', gen: 'dieses' },
  };
  return table[g][kase];
}

/**
 * Adjective declension endings:
 * detType: 'def' (weak), 'indef' (mixed), 'zero' (strong)
 */
export function adjEnding(detType, g, kase, pl = false) {
  if (detType === 'def') {
    if (pl) return 'en';
    if (kase === 'nom') return 'e';
    if (kase === 'akk') return g === 'm' ? 'en' : 'e';
    return 'en'; // dat & gen
  }
  if (detType === 'indef') {
    if (pl) return 'en'; // after meine/keine/etc.
    if (kase === 'nom') {
      if (g === 'm') return 'er';
      if (g === 'f') return 'e';
      return 'es';
    }
    if (kase === 'akk') {
      if (g === 'm') return 'en';
      if (g === 'f') return 'e';
      return 'es';
    }
    return 'en'; // dat & gen
  }
  // 'zero' (strong declension)
  if (pl) {
    if (kase === 'nom' || kase === 'akk') return 'e';
    if (kase === 'dat') return 'en';
    return 'er';
  }
  const strong = {
    m: { nom: 'er', akk: 'en', dat: 'em', gen: 'en' },
    f: { nom: 'e', akk: 'e', dat: 'er', gen: 'er' },
    n: { nom: 'es', akk: 'es', dat: 'em', gen: 'en' },
  };
  return strong[g][kase];
}

export function inflectAdj(adj, detType, g, kase, pl = false) {
  const stem = adj.attrStem || adj.base;
  return stem + adjEnding(detType, g, kase, pl);
}

/**
 * Inflect a noun for case/number, handling weak nouns & dative plural & genitive singular.
 */
export function inflectNoun(noun, kase, pl = false) {
  if (pl) {
    if (!noun.pl) return noun.nom;
    return kase === 'dat' ? noun.datPl : noun.pl;
  }
  if (kase === 'gen') return noun.gen;
  if (noun.weak && (kase === 'akk' || kase === 'dat')) {
    return noun.weakObl;
  }
  return noun.nom;
}

/**
 * Build a complete inflected noun phrase:
 * det: 'def' | 'dem' | 'zero' | 'ein' | 'kein' | 'mein' | 'dein' | 'sein' | 'ihr' | 'unser' | 'euer' | 'Ihr'
 */
export function buildNP(noun, { det = 'def', kase = 'nom', pl = false, adj = null } = {}) {
  const effectivePl = pl && Boolean(noun.pl);
  let detWord = '';
  let detType = 'zero';

  if (det === 'def') {
    detWord = defArt(noun.g, kase, effectivePl);
    detType = 'def';
  } else if (det === 'dem') {
    detWord = demArt(noun.g, kase, effectivePl);
    detType = 'def';
  } else if (det === 'zero') {
    detWord = '';
    detType = 'zero';
  } else {
    detWord = indefArt(noun.g, kase, det, effectivePl);
    detType = effectivePl && det === 'ein' ? 'zero' : 'indef';
  }

  const adjWord = adj ? inflectAdj(adj, detType, noun.g, kase, effectivePl) : '';
  const nounWord = inflectNoun(noun, kase, effectivePl);

  return [detWord, adjWord, nounWord].filter(Boolean).join(' ');
}

/**
 * Personal pronouns across Nominativ, Akkusativ, Dativ
 */
export function persPron(person, kase) {
  const table = {
    ich: { nom: 'ich', akk: 'mich', dat: 'mir' },
    du: { nom: 'du', akk: 'dich', dat: 'dir' },
    er: { nom: 'er', akk: 'ihn', dat: 'ihm' },
    sieSg: { nom: 'sie', akk: 'sie', dat: 'ihr' },
    es: { nom: 'es', akk: 'es', dat: 'ihm' },
    wir: { nom: 'wir', akk: 'uns', dat: 'uns' },
    ihr: { nom: 'ihr', akk: 'euch', dat: 'euch' },
    siePl: { nom: 'sie', akk: 'sie', dat: 'ihnen' },
    Sie: { nom: 'Sie', akk: 'Sie', dat: 'Ihnen' },
  };
  return table[person][kase];
}

export function reflPron(person, kase = 'akk') {
  const table = {
    ich: kase === 'dat' ? 'mir' : 'mich',
    du: kase === 'dat' ? 'dir' : 'dich',
    er: 'sich',
    sieSg: 'sich',
    es: 'sich',
    wir: 'uns',
    ihr: 'euch',
    siePl: 'sich',
    Sie: 'sich',
  };
  return table[person];
}

export function cap(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Deterministic shuffle using seed so generated exercises are stable across builds
 * and reorder tokens never equal the exact solution when length > 2.
 */
export function deterministicShuffle(items, seedNum) {
  const arr = [...items];
  let s = seedNum + 1337;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.length > 2 && arr.every((v, idx) => v === items[idx])) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr;
}
