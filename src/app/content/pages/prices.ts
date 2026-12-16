import { LocalizedPage } from '../types';

/**
 * /prices - h1, intro and meta texts. The price lists themselves come from
 * data/prices.ts (PRICE_SECTIONS, PRICES) and are rendered by PricesComponent.
 */
export const PRICES_PAGE: LocalizedPage = {
  ka: {
    seo: {
      title: 'ფასები - სარიტუალო მომსახურება თბილისში | რიტუალ სერვისი',
      description: 'სარიტუალო მომსახურების ფასები თბილისში: [[სასახლეები {FROM_PRICE} ₾-დან, ]]საპანაშვიდე დარბაზი {MIN_PRICE:mourning-hall} ₾-დან დღეში, გადასვენება, ბალზამირება, მაცივრები. 24/7.',
      keywords: 'ფასები, სარიტუალო მომსახურების ფასები, დაკრძალვის ფასი, სასახლის ფასი, საპანაშვიდე დარბაზის ფასი, კატაფალკის ფასი, ბალზამირების ფასი, fasebi',
    },
    hero: { h1: 'ფასები - სარიტუალო მომსახურება', imageAlt: 'ფასები' },
    blocks: [
      { type: 'p', text: 'ძირითადი მომსახურების ყველა ფასი ერთ გვერდზე. კითხვების შემთხვევაში დაგვიკავშირდით ნებისმიერ დროს, 24/7: {PHONE}' },
    ],
  },
  en: {
    seo: {
      title: 'Funeral Service Prices in Tbilisi | Ritual Service',
      description: 'Funeral service prices in Tbilisi: [[coffins from {FROM_PRICE} GEL, ]]mourning halls from {MIN_PRICE:mourning-hall} GEL per day, transportation, embalming, refrigeration. Open 24/7.',
      keywords: 'funeral prices, funeral service prices, coffin prices, mourning hall price, hearse price, embalming price, Tbilisi',
    },
    hero: { h1: 'Prices - Funeral Services', imageAlt: 'Prices' },
    blocks: [
      { type: 'p', text: 'All prices of our main services in one place. If you have any questions, please contact us at any time, 24/7: {PHONE}' },
    ],
  },
  ru: {
    seo: {
      title: 'Цены на ритуальные услуги в Тбилиси | Ритуал Сервис',
      description: 'Цены на ритуальные услуги в Тбилиси: [[гробы от {FROM_PRICE} лари, ]]траурные залы от {MIN_PRICE:mourning-hall} лари в сутки, перевозка усопшего, бальзамирование, холодильники. 24/7.',
      keywords: 'цены на ритуальные услуги, цены на похороны, цена гроба, цена траурного зала, цена катафалка, цена бальзамирования, Тбилиси',
    },
    hero: { h1: 'Цены - ритуальные услуги', imageAlt: 'Цены' },
    blocks: [
      { type: 'p', text: 'Все цены на основные услуги на одной странице. Если у вас есть вопросы, свяжитесь с нами в любое время, 24/7: {PHONE}' },
    ],
  },
};
