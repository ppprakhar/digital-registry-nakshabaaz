const DEVANAGARI_RANGE = /[\u0900-\u097F]/;

function isDevanagari(text: string): boolean {
  return DEVANAGARI_RANGE.test(text);
}

function isVowel(ch: string): boolean {
  return "aeiou".includes(ch);
}

const CONS_TRIGRAPH: Record<string, string> = {
  ksh: "क्ष",
  gya: "ज्ञ",
  ngh: "ंह",
  nk:  "ंक",
};

const CONS_DIGRAPH: Record<string, string> = {
  sh: "श",
  ch: "च",
  th: "थ",
  dh: "ध",
  ph: "फ",
  bh: "भ",
  gh: "घ",
  kh: "ख",
  jh: "झ",
  nh: "ञ",
  ny: "ञ",
  tr: "त्र",
  pr: "प्र",
  br: "ब्र",
  gr: "ग्र",
  kr: "क्र",
  dr: "द्र",
  fr: "फ्र",
};

const CONS_SINGLE: Record<string, string> = {
  k: "क",
  g: "ग",
  j: "ज",
  t: "त",
  d: "द",
  n: "न",
  p: "प",
  b: "ब",
  m: "म",
  r: "र",
  l: "ल",
  v: "व",
  w: "व",
  y: "य",
  s: "स",
  h: "ह",
  f: "फ",
  z: "ज",
  q: "क",
  c: "क",
  x: "क्स",
};

const IND_VOWEL_DIGRAPH: Record<string, string> = {
  aa: "आ",
  ai: "ऐ",
  au: "औ",
  ee: "ई",
  ii: "ई",
  oo: "ऊ",
  uu: "ऊ",
};

const IND_VOWEL_SINGLE: Record<string, string> = {
  a: "अ",
  e: "ए",
  i: "इ",
  o: "ओ",
  u: "उ",
};

const MATRA_DIGRAPH: Record<string, string> = {
  aa: "ा",
  ai: "ै",
  au: "ौ",
  ee: "ी",
  ii: "ी",
  oo: "ू",
  uu: "ू",
};

const MATRA_SINGLE: Record<string, string> = {
  a: "ा",
  e: "े",
  i: "ि",
  o: "ो",
  u: "ु",
};

const HALANT = "्";
const ANUSVARA = "ं";

function processWord(word: string): string {
  const w = word.toLowerCase();
  let result = "";
  let afterCons = false;
  let i = 0;

  while (i < w.length) {
    const ch4 = w.slice(i, i + 4);
    const ch3 = w.slice(i, i + 3);
    const ch2 = w.slice(i, i + 2);
    const ch1 = w[i];

    if (ch4 === "shri") {
      if (afterCons) result += HALANT;
      result += "श्री";
      afterCons = false;
      i += 4;
      continue;
    }

    if (CONS_TRIGRAPH[ch3]) {
      const val = CONS_TRIGRAPH[ch3];
      if (val === ANUSVARA + "ह" || val === ANUSVARA + "क") {
        result += val;
        afterCons = false;
      } else {
        if (afterCons) result += HALANT;
        result += val;
        afterCons = true;
      }
      i += 3;
      continue;
    }

    if (IND_VOWEL_DIGRAPH[ch2]) {
      result += afterCons ? MATRA_DIGRAPH[ch2] : IND_VOWEL_DIGRAPH[ch2];
      afterCons = false;
      i += 2;
      continue;
    }

    if (CONS_DIGRAPH[ch2]) {
      if (afterCons) result += HALANT;
      result += CONS_DIGRAPH[ch2];
      afterCons = true;
      i += 2;
      continue;
    }

    if (isVowel(ch1)) {
      if (ch1 === "a" && afterCons) {
        const next1 = w[i + 1] ?? "";
        const next2 = w[i + 2] ?? "";
        const nextIsCons = next1 !== "" && !isVowel(next1) && /[a-z]/.test(next1);
        const afterNextIsCons = next2 !== "" && !isVowel(next2) && /[a-z]/.test(next2);
        if (nextIsCons && afterNextIsCons) {
          afterCons = false;
        } else {
          result += MATRA_SINGLE["a"];
          afterCons = false;
        }
      } else if (afterCons) {
        result += MATRA_SINGLE[ch1] ?? ch1;
        afterCons = false;
      } else {
        result += IND_VOWEL_SINGLE[ch1] ?? ch1;
        afterCons = false;
      }
      i++;
      continue;
    }

    if (CONS_SINGLE[ch1]) {
      if (afterCons) result += HALANT;
      result += CONS_SINGLE[ch1];
      afterCons = true;
      i++;
      continue;
    }

    if (afterCons) {
      afterCons = false;
    }
    result += ch1;
    i++;
  }

  return result;
}

export function transliterate(text: string): string {
  if (!text || !text.trim()) return text;
  if (isDevanagari(text)) return text;

  return text
    .split(/(\s+|[^a-zA-Z\u0900-\u097F]+)/)
    .map((part) => {
      if (!part) return part;
      if (/^[a-zA-Z]+$/.test(part)) {
        return processWord(part);
      }
      return part;
    })
    .join("");
}
