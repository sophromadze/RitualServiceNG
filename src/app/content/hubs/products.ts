import { LocalizedHub } from '../types';

/** /products - hub reduced to two cards (RESTRUCTURE.md §3.3). */
export const PRODUCTS_HUB: LocalizedHub = {
  ka: {
    seo: {
      title: 'სარიტუალო პროდუქცია - სასახლეები და სასაფლაოს აქსესუარები | რიტუალ სერვისი',
      description: 'ქართული და უკრაინული სასახლეები[[ {FROM_PRICE} ლარიდან]] და სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები.',
      keywords: 'სარიტუალო პროდუქცია, სარიტუალო პროდუქტები, სასახლეები, კუბო, სასახლის ფასი, სასაფლაოს აქსესუარები, სასანთლეები, საყვავილეები, ჯვრები, sasaxleebi, sasapleos aqsesuarebi',
    },
    hero: { h1: 'სარიტუალო პროდუქცია - სასახლეები და სასაფლაოს აქსესუარები', image: '/images/services2.webp' },
    intro: [
      'რიტუალ სერვისში შეიძენთ ქართული და უკრაინული წარმოების სასახლეებს - ხელმისაწვდომი ფასის მოდელებიდან პრემიუმ კოლექციამდე, ასევე სასაფლაოს მოსაწყობად საჭირო აქსესუარებს.',
    ],
    entries: [
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'ქართული და უკრაინული[[ · {FROM_PRICE} ლარიდან]]',
        buttons: [
          { label: 'ქართული სასახლეები', fragment: 'georgian' },
          { label: 'უკრაინული სასახლეები', fragment: 'ukrainian' },
        ],
      },
      { pageId: 'cemetery-accessories' },
    ],
    after: [
      { type: 'link', pageId: 'primary-ritual-service', text: 'სუდარა, სარიტუალო მაცივარი და ხის ჯვრები შედის პირველად სარიტუალო მომსახურებაში' },
    ],
  },
  en: {
    seo: {
      title: 'Funeral Products - Coffins and Cemetery Accessories | Ritual Service',
      description: 'Georgian and Ukrainian coffins[[ from {FROM_PRICE} GEL]] and cemetery accessories - candle holders, flower vases, crosses.',
      keywords: 'funeral products, coffins, coffin prices, cemetery accessories, candle holders, flower vases, crosses',
    },
    hero: { h1: 'Funeral Products - Coffins and Cemetery Accessories', image: '/images/services2.webp' },
    intro: [
      'At Ritual Service you can buy Georgian and Ukrainian made coffins - from affordable models to a premium collection - as well as the accessories needed to arrange a grave.',
    ],
    entries: [
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'Georgian and Ukrainian[[ · from {FROM_PRICE} GEL]]',
        buttons: [
          { label: 'Georgian coffins', fragment: 'georgian' },
          { label: 'Ukrainian coffins', fragment: 'ukrainian' },
        ],
      },
      { pageId: 'cemetery-accessories' },
    ],
    after: [
      { type: 'link', pageId: 'primary-ritual-service', text: 'Shrouds, funeral refrigerators and wooden crosses are part of the primary funeral service' },
    ],
  },
  ru: {
    seo: {
      title: 'Ритуальная продукция - гробы и кладбищенские аксессуары | Ритуал Сервис',
      description: 'Грузинские и украинские гробы[[ от {FROM_PRICE} лари]] и кладбищенские аксессуары - подсвечники, вазы для цветов, кресты.',
      keywords: 'ритуальная продукция, гробы, цены на гробы, кладбищенские аксессуары, подсвечники, вазы для цветов, кресты',
    },
    hero: { h1: 'Ритуальная продукция - гробы и кладбищенские аксессуары', image: '/images/services2.webp' },
    intro: [
      'В Ритуал Сервис можно приобрести гробы грузинского и украинского производства - от моделей по доступной цене до премиальной коллекции, а также аксессуары для обустройства могилы.',
    ],
    entries: [
      {
        pageId: 'coffins', variant: 'coffins',
        text: 'Грузинские и украинские[[ · от {FROM_PRICE} лари]]',
        buttons: [
          { label: 'Грузинские гробы', fragment: 'georgian' },
          { label: 'Украинские гробы', fragment: 'ukrainian' },
        ],
      },
      { pageId: 'cemetery-accessories' },
    ],
    after: [
      { type: 'link', pageId: 'primary-ritual-service', text: 'Саван, ритуальный холодильник и деревянные кресты входят в первичные ритуальные услуги' },
    ],
  },
};
