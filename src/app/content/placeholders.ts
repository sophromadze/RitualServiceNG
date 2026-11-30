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
