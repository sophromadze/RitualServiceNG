import { LocalizedPage } from '../types';

/**
 * /products/refrigeration - restored in Revision 2 (was merged into
 * primary-ritual-service). The URL stays under /products/; breadcrumb:
 * Services › Primary funeral service › this page.
 * Old text + SEO from git 579064e; the client's line (delivery and service of
 * the funeral refrigerator on site) added.
 */
export const REFRIGERATION: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასახლე კუბო მაცივრები - რიტუალ სერვისი',
      description: 'სასახლე-მაცივრები და სტაციონარული მაცივრები - მთლიანი მომსახურება {MIN_PRICE:refrigeration} ₾-დან. ადგილზე მიტანა თბილისსა და რეგიონებში.',
      keywords: 'სასახლე კუბო მაცივრები, sasaxle macivrebi, სასახლე-მაცივრები, refrigeration',
    },
    hero: {
      h1: 'სასახლე კუბო მაცივრები',
      image: '/images/kubo-macivrebi.webp',
      imageAlt: 'სასახლე კუბო მაცივრები',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ უმაღლესი ხარისხის სასახლე მაცივარს, რომელიც უზრუნველყოფს გარდაცვლილის დროებით დაყოვნებას დაკრძალვამდე.' },
      { type: 'p', text: 'საჭიროების შემთხვევაში სარიტუალო მაცივარს ადგილზე მოგიტანთ და მომსახურებას გაგიწევთ.' },
      { type: 'h2', text: 'გთავაზობთ ორი სახეობის სასახლე მაცივარს' },
      { type: 'cards', items: [{ title: 'ამერიკული მაცივარი' }, { title: 'სტანდარტული მაცივარი' }] },
      { type: 'p', text: 'განსხვავება აღნიშნულ სახეობებში არის ფასი და სასახლის სტილი.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'სარიტუალო მაცივარი პირველადი სარიტუალო მომსახურების ნაწილია' },
      { type: 'contact', text: 'სასახლე მაცივრის მიწოდება შეგვიძლია ნებისმიერ ლოკაციაზე თბილისსა თუ რეგიონებში. დეტალური ინფორმაციის მისაღებად დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Refrigeration - Ritual Service',
      description: 'Coffin-refrigerators and stationary refrigerators - from {MIN_PRICE:refrigeration} GEL for the whole service. Delivery in Tbilisi and the regions.',
      keywords: 'სასახლე კუბო მაცივრები, sasaxle macivrebi, სასახლე-მაცივრები, refrigeration',
    },
    hero: {
      h1: 'Refrigeration',
      image: '/images/kubo-macivrebi.webp',
      imageAlt: 'Refrigeration',
    },
    blocks: [
      { type: 'p', text: 'Funeral Bureau {BRAND} offers high-quality coffin refrigeration that ensures temporary preservation of the deceased before burial.' },
      { type: 'p', text: 'When needed, we deliver the funeral refrigerator on site and service it.' },
      { type: 'h2', text: 'We offer two types of coffin refrigeration' },
      { type: 'cards', items: [{ title: 'American Refrigerator' }, { title: 'Standard Refrigerator' }] },
      { type: 'p', text: 'The difference between these types is price and coffin style.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'The funeral refrigerator is part of the primary funeral service' },
      { type: 'contact', text: 'We can deliver coffin refrigeration to any location in Tbilisi or regions. For detailed information contact us at' },
    ],
  },
  ru: {
    seo: {
      title: 'Холодильники - Ритуал Сервис',
      description: 'Гробы-холодильники и стационарные холодильники - от {MIN_PRICE:refrigeration} лари за всю услугу. Доставка по Тбилиси и регионам.',
      keywords: 'სასახლე კუბო მაცივრები, sasaxle macivrebi, სასახლე-მაცივრები, refrigeration',
    },
    hero: {
      h1: 'Холодильники',
      image: '/images/kubo-macivrebi.webp',
      imageAlt: 'Холодильники',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает высококачественные гробы-холодильники, которые обеспечивают временное сохранение усопшего до захоронения.' },
      { type: 'p', text: 'При необходимости мы доставим ритуальный холодильник на место и обеспечим его обслуживание.' },
      { type: 'h2', text: 'Предлагаем два вида гробов-холодильников' },
      { type: 'cards', items: [{ title: 'Американский холодильник' }, { title: 'Стандартный холодильник' }] },
      { type: 'p', text: 'Разница между этими видами заключается в цене и стиле гроба.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Ритуальный холодильник входит в первичные ритуальные услуги' },
      { type: 'contact', text: 'Мы можем доставить гроб-холодильник в любое место в Тбилиси или регионах. Для получения подробной информации свяжитесь с нами по номеру' },
    ],
  },
};
