import { Lang, SITE, ruYears } from '../data/site-config';
import { getFromPrice } from '../data/coffins';

/**
 * Replaces {PHONE} {YEARS} {YEARS_RU} {FOUNDING_YEAR} {BRAND} {FROM_PRICE}
 * in any text. Pure function: works the same during prerender and in the
 * browser, so the prerendered HTML already contains the final values.
 *
 * Price phrases are wrapped in [[ ]]: "სასახლეები[[ {FROM_PRICE} ლარიდან]]".
 * If no Georgian model has a price, the whole [[...]] segment disappears
 * (the "from X GEL" phrase is not shown at all); otherwise only the brackets go.
 */
export function fill(text: string, lang: Lang): string {
  if (!text || (text.indexOf('{') === -1 && text.indexOf('[[') === -1)) return text;
  const years = SITE.yearsInBusiness;
  const fromPrice = getFromPrice('georgian');
  return text
    .replace(/\[\[([\s\S]*?)\]\]/g, (_, inner: string) => (fromPrice === null ? '' : inner))
    .replace(/\{PHONE\}/g, SITE.contact.phone.display)
    .replace(/\{YEARS_RU\}/g, `${years} ${ruYears(years)}`)
    .replace(/\{YEARS\}/g, String(years))
    .replace(/\{FOUNDING_YEAR\}/g, String(SITE.foundingYear))
    .replace(/\{BRAND\}/g, SITE.brand[lang])
    .replace(/\{FROM_PRICE\}/g, fromPrice === null ? '' : String(fromPrice));
}

/** Price label: ka/ru "600 ₾", en "600 GEL". */
export function formatPrice(price: number, lang: Lang): string {
  return lang === 'en' ? `${price} GEL` : `${price} ₾`;
}

/** Inline page link inside a paragraph: `[text](page:<id>)`. */
const INLINE_RE = /\[([^\]]+)\]\(page:([\w-]+)\)|\{PHONE\}/g;

export interface TextSegment {
  text: string;
  /** Link to this page (site-structure id). */
  pageId?: string;
  /** Phone link. */
  tel?: boolean;
}

/** Splits paragraph text into plain text, page links and the phone link. */
export function textSegments(text: string): TextSegment[] {
  const out: TextSegment[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    out.push(m[0] === '{PHONE}' ? { text: m[0], tel: true } : { text: m[1], pageId: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/** Paragraph text without link markup (summaries, meta texts). */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\(page:[\w-]+\)/g, '$1');
}
