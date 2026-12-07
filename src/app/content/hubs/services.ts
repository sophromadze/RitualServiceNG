import { LocalizedHub } from '../types';

/** /services - hub of the ritual services (RESTRUCTURE.md §3.0). */
export const SERVICES_HUB: LocalizedHub = {
  ka: {
    seo: {
      title: 'სარიტუალო მომსახურება 24/7 - დამკრძალავი ბიურო რიტუალ სერვისი',
      description: 'პირველადი სარიტუალო მომსახურება, სასახლეები[[ {FROM_PRICE} ლარიდან]], გადასვენება კატაფალკით, საპანაშვიდე დარბაზები და საქელეხო დარბაზი თბილისში. 24/7.',
      keywords: 'სარიტუალო მომსახურება, დამკრძალავი ბიურო, დაკრძალვის სერვისები, პირველადი სარიტუალო მომსახურება, ბალზამირება, მიცვალებულის ჩაცმა, სასახლეები, კატაფალკა, გადასვენება, საპანაშვიდე დარბაზი, საქელეხო დარბაზი, ჩასასვენებელი ლიფტი, damkrdzalavi biuro, balzamireba, katafalka, gadasveneba, sapanashvide, sudara',
    },
    hero: { h1: 'სარიტუალო მომსახურება - დამკრძალავი ბიურო {BRAND}', image: '/images/services.webp', imagePosition: '30% center' },
    intro: [
      '{BRAND} {YEARS} წელია, 24 საათის განმავლობაში გთავაზობთ სარიტუალო მომსახურების სრულ სპექტრს - პირველადი მომსახურებიდან და სასახლის შერჩევიდან გადასვენებამდე, საპანაშვიდე დარბაზამდე და საქელეხო დარბაზამდე. ყველაფერს ერთ ადგილას მოვაგვარებთ, რომ რთულ დღეებში დამატებით არაფერზე მოგიწიოთ ზრუნვა.',
    ],
    entries: [
      { pageId: 'primary-ritual-service' },
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'ქართული და უკრაინული წარმოების სასახლეები[[ - ქართული სასახლეების ფასი იწყება {FROM_PRICE} ლარიდან]].',
        buttons: [
          { label: 'ქართული სასახლეები', pageId: 'coffins-georgian' },
          { label: 'უკრაინული სასახლეები', pageId: 'coffins-ukrainian' },
        ],
      },
      { pageId: 'transportation' },
      { pageId: 'hall' },
      { pageId: 'mourning-hall' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'cemetery-services', text: 'სასაფლაოს მომსახურება' },
    ],
  },
  en: {
    seo: {
      title: 'Funeral Services 24/7 - Ritual Service Funeral Home',
      description: 'Primary funeral service, coffins[[ from {FROM_PRICE} GEL]], hearse transportation, mourning halls and a memorial reception hall in Tbilisi. 24/7.',
      keywords: 'funeral services, funeral home Tbilisi, primary funeral service, embalming, dressing of the deceased, coffins, hearse, transportation of the deceased, mourning hall, memorial reception hall, lifting machine',
    },
    hero: { h1: 'Funeral Services - {BRAND} Funeral Home', image: '/images/services.webp', imagePosition: '30% center' },
    intro: [
      'For {YEARS} years, {BRAND} has been providing the full range of funeral services around the clock - from the primary service and choosing a coffin to transportation, mourning halls and a memorial reception hall. We take care of everything in one place, so that in these difficult days you have nothing else to worry about.',
    ],
    entries: [
      { pageId: 'primary-ritual-service' },
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'Georgian and Ukrainian coffins[[ - Georgian coffins start at {FROM_PRICE} GEL]].',
        buttons: [
          { label: 'Georgian coffins', pageId: 'coffins-georgian' },
          { label: 'Ukrainian coffins', pageId: 'coffins-ukrainian' },
        ],
      },
      { pageId: 'transportation' },
      { pageId: 'hall' },
      { pageId: 'mourning-hall' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'cemetery-services', text: 'Cemetery services' },
    ],
  },
  ru: {
    seo: {
      title: 'Ритуальные услуги 24/7 - похоронное бюро Ритуал Сервис',
      description: 'Первичные ритуальные услуги, гробы[[ от {FROM_PRICE} лари]], перевозка на катафалке, траурные залы и зал для поминок в Тбилиси. 24/7.',
      keywords: 'ритуальные услуги, похоронное бюро Тбилиси, первичные ритуальные услуги, бальзамирование, одевание усопшего, гробы, катафалк, перевозка покойного, траурный зал, зал для поминок, подъемная машина',
    },
    hero: { h1: 'Ритуальные услуги - похоронное бюро {BRAND}', image: '/images/services.webp', imagePosition: '30% center' },
    intro: [
      '{BRAND} уже {YEARS_RU} круглосуточно предоставляет полный комплекс ритуальных услуг - от первичного обслуживания и выбора гроба до перевозки, траурного зала и зала для поминок. Мы решим все вопросы в одном месте, чтобы в эти тяжелые дни вам не пришлось беспокоиться ни о чем другом.',
    ],
    entries: [
      { pageId: 'primary-ritual-service' },
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'Гробы грузинского и украинского производства[[ - цены на грузинские гробы от {FROM_PRICE} лари]].',
        buttons: [
          { label: 'Грузинские гробы', pageId: 'coffins-georgian' },
          { label: 'Украинские гробы', pageId: 'coffins-ukrainian' },
        ],
      },
      { pageId: 'transportation' },
      { pageId: 'hall' },
      { pageId: 'mourning-hall' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'cemetery-services', text: 'Услуги на кладбище' },
    ],
  },
};
