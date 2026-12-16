import { LocalizedPage } from '../types';

/**
 * /products/coffins - overview (Revision 2). Not a catalog: short intro, the
 * old page's general text, two big cards to the type pages and the contact
 * line. The catalogs live on /products/coffins/georgian and /ukrainian.
 * There is no Italian coffin category ("იტალიური ..." are Georgian model names).
 * A tab bar (all / Georgian / Ukrainian) is rendered above the hero by
 * ContentPageComponent for this page and its two children.
 */
export const COFFINS_PAGE: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასახლეები და ფასები - ქართული და უკრაინული | რიტუალ სერვისი',
      description: 'ქართული სასახლეები[[ (ფასი {FROM_PRICE} ლარიდან)]] და უკრაინული პრემიუმ სასახლეები. კონსულტაცია, შერჩევა და მიტანა თბილისსა და რეგიონებში.',
      keywords: 'სასახლეები, სასახლე, კუბო, კუბოები, სასახლე კუბოები, სასახლის ფასი, ხის სასახლეები, sasaxleebi, sasaxle, kubo, sarkofagi',
    },
    hero: {
      h1: '("კუბო") სასახლეები - ქართული და უკრაინული წარმოების',
      image: '/images/kuboebi-3.webp',
      imageAlt: '("კუბო") სასახლეები - ქართული და უკრაინული წარმოების',
    },
    blocks: [
      { type: 'p', text: 'რიტუალ სერვისში წარმოდგენილია ქართული და უკრაინული წარმოების ("კუბო") სასახლეები - ხელმისაწვდომი ფასის მოდელებიდან პრემიუმ კოლექციამდე.[[ ქართული სასახლეების ფასი იწყება {FROM_PRICE} ლარიდან.]]' },
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ სრულად ორგანიზებულ და ღირსეულ მომსახურებას. ჩვენს ბიუროში შეგიძლიათ შეიძინოთ მაღალი ხარისხის სხვადასხვა დიზაინის სასახლეები, რომლებიც პასუხობს როგორც ტრადიციულ, ისე თანამედროვე მოთხოვნებს.' },
      {
        type: 'pages', large: true, items: [
          { pageId: 'coffins-georgian', text: '[[{FROM_PRICE} ლარიდან. ]]წიფელი, წაბლი, კაკალი, ფიჭვი, MDF და შერეული მასალა - მოდელები და ფასები კატალოგში.' },
          { pageId: 'coffins-ukrainian', text: 'პრემიუმ კოლექცია - უმაღლესი ხარისხის კაკალი, წაბლი და პრემიუმ შერეული მასალა, დახვეწილი დიზაინი.' },
        ],
      },
      { type: 'prices', title: 'დამატებით' },
      { type: 'contact', text: 'თუ არ იცით, რომელი კუბო შეარჩიოთ, ჩვენი კონსულტანტი აგიხსნით მასალებსა და მოდელებს შორის განსხვავებას. სასახლის ადგილზე მიტანა შესაძლებელია თბილისსა და რეგიონებში. დეტალებისთვის დაგვიკავშირდით:' },
    ],
  },
  en: {
    seo: {
      title: 'Coffins and Prices - Georgian and Ukrainian | Ritual Service',
      description: 'Georgian coffins[[ (price from {FROM_PRICE} GEL)]] and premium Ukrainian coffins. Advice, selection and delivery in Tbilisi and the regions.',
      keywords: 'coffins, coffin, coffin prices, wooden coffins, coffins Tbilisi, funeral coffins',
    },
    hero: {
      h1: 'Coffins - Georgian and Ukrainian Made',
      image: '/images/kuboebi-3.webp',
      imageAlt: 'Coffins - Georgian and Ukrainian made',
    },
    blocks: [
      { type: 'p', text: 'Ritual Service offers Georgian and Ukrainian made coffins - from affordable models to a premium collection.[[ Georgian coffins start at {FROM_PRICE} GEL.]]' },
      { type: 'p', text: 'Funeral bureau {BRAND} offers fully organized and dignified services. In our bureau you can purchase high-quality coffins of various designs that meet both traditional and modern requirements.' },
      {
        type: 'pages', large: true, items: [
          { pageId: 'coffins-georgian', text: '[[From {FROM_PRICE} GEL. ]]Beech, chestnut, walnut, pine, MDF and mixed materials - models and prices in the catalog.' },
          { pageId: 'coffins-ukrainian', text: 'Premium collection - top-quality walnut, chestnut and premium mixed materials, refined design.' },
        ],
      },
      { type: 'prices', title: 'Additional' },
      { type: 'contact', text: 'If you are not sure how to choose, our consultant will help you. Coffins can be delivered in Tbilisi and the regions. For details, please call:' },
    ],
  },
  ru: {
    seo: {
      title: 'Гробы и цены - грузинские и украинские | Ритуал Сервис',
      description: 'Грузинские гробы[[ (цена от {FROM_PRICE} лари)]] и украинские гробы премиум-класса. Консультация, подбор и доставка по Тбилиси и регионам.',
      keywords: 'гробы, гроб, цены на гробы, деревянные гробы, гробы Тбилиси, ритуальные гробы',
    },
    hero: {
      h1: 'Гробы - грузинского и украинского производства',
      image: '/images/kuboebi-3.webp',
      imageAlt: 'Гробы - грузинского и украинского производства',
    },
    blocks: [
      { type: 'p', text: 'В Ритуал Сервис представлены гробы грузинского и украинского производства - от моделей по доступной цене до премиальной коллекции.[[ Цены на грузинские гробы начинаются от {FROM_PRICE} лари.]]' },
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает полностью организованные и достойные услуги. В нашем бюро вы можете приобрести высококачественные гробы различных дизайнов, которые отвечают как традиционным, так и современным требованиям.' },
      {
        type: 'pages', large: true, items: [
          { pageId: 'coffins-georgian', text: '[[От {FROM_PRICE} лари. ]]Бук, каштан, орех, сосна, МДФ и смешанные материалы - модели и цены в каталоге.' },
          { pageId: 'coffins-ukrainian', text: 'Премиальная коллекция - орех и каштан высшего качества, премиальные смешанные материалы, изысканный дизайн.' },
        ],
      },
      { type: 'prices', title: 'Дополнительно' },
      { type: 'contact', text: 'Если вы не знаете, как выбрать, вам поможет наш консультант. Доставка гроба возможна по Тбилиси и регионам. За подробностями обращайтесь:' },
    ],
  },
};
