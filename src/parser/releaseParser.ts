export type ParsedCategories = {
  features: string[];
  enhancements: string[];
  bugFixes: string[];
  breakingChanges: string[];
  notes: string[];
  others: string[];
};

const SECTION_KEYS = {
  'FEATURES': 'features',
  'ENHANCEMENTS': 'enhancements',
  'BUG FIXES': 'bugFixes',
  'BREAKING CHANGES': 'breakingChanges',
  'NOTES': 'notes',
} as const;

type SectionKey = keyof typeof SECTION_KEYS;

export function parseReleaseBody(body: string): ParsedCategories {
  const categories: ParsedCategories = {
    features: [],
    enhancements: [],
    bugFixes: [],
    breakingChanges: [],
    notes: [],
    others: [],
  };

  if (!body.trim()) return categories;

  const lines = body
    .replace(/\r\n?/g, '\n')
    .split('\n');

  let current: keyof ParsedCategories | 'others' = 'others';

  for (let raw of lines) {
    const line = raw.trimEnd();
    // セクション見出し判定(末尾コロンあり/なし両対応, 大文字一致)
    const header = line.replace(/:$/, '').toUpperCase();
    if ((header as SectionKey) in SECTION_KEYS) {
      current = SECTION_KEYS[header as SectionKey] as keyof ParsedCategories;
      continue;
    }

    // 箇条書きのみ収集
    const m = /^[-*]\s+(.+)$/.exec(line);
    if (m) {
      const text = m[1].trim();
      if (!text) continue;
      categories[current].push(text);
    }
  }

  return categories;
}

