import { LocalizedPage } from '../types';

/**
 * /products/coffins/ukrainian (Revision 2) - RESTRUCTURE.md §3.2 section B +
 * the Ukrainian catalog ("models and prices coming soon" until the client
 * sends them; the ItemList JSON-LD appears automatically once models exist).
 * No Georgian models or images on this page. No hero photo yet: placeholder
 * until Ukrainian coffin photos exist (public/images/coffins/ukrainian/).
 * The patriarch sentence is about the TYPE of coffin; never use it in meta/schema.
 */
export const COFFINS_UKRAINIAN: LocalizedPage = {
  ka: {
    seo: {
      title: 'უკრაინული სასახლეები - პრემიუმ კოლექცია | რიტუალ სერვისი',
      description: 'უკრაინული წარმოების პრემიუმ სასახლეები კაკლისა და წაბლისგან, პრემიუმ შერეული მასალის მოდელები. კონსულტაცია და მიტანა თბილისსა და რეგიონებში.',
      keywords: 'უკრაინული სასახლეები, უკრაინული კუბო, პრემიუმ სასახლეები, კაკლის სასახლე, წაბლის სასახლე, ukrainuli sasaxleebi',
    },
    hero: {
      h1: 'უკრაინული სასახლეები - პრემიუმ ხარისხი და გამორჩეული დიზაინი',
      imageAlt: 'უკრაინული სასახლეები',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ უკრაინული წარმოების პრემიუმ კატეგორიის სასახლეებს, რომლებიც გამოირჩევა დახვეწილი დიზაინით, განსაკუთრებული მასალებითა და შესრულების მაღალი სტანდარტით.' },
      { type: 'p', text: 'კოლექციაში წარმოდგენილია უმაღლესი ხარისხის კაკლისა და წაბლისგან დამზადებული სასახლეები, ასევე პრემიუმ შერეული მასალის მოდელები.' },
      { type: 'p', text: 'თითოეული მოდელი შექმნილია ტრადიციული ესთეტიკისა და მაღალი საწარმოო სტანდარტების გათვალისწინებით - დეტალების ზედმიწევნითი დამუშავებითა და მასალის გამორჩეული ხარისხით. ეს არჩევანია მათთვის, ვინც უპირატესობას განსაკუთრებულ ხარისხსა და დახვეწილ დიზაინს ანიჭებს.' },
      { type: 'p', strong: true, text: 'ამ ტიპის უკრაინული სასახლეები არაერთი ცნობილი ადამიანის დაკრძალვისას გამოიყენებოდა, მათ შორის საქართველოს კათოლიკოს-პატრიარქის დაკრძალვისასაც.' },
      { type: 'highlight', text: 'ჩვენი პრემიუმ კოლექცია აერთიანებს უმაღლესი ხარისხის მასალებს, დახვეწილ დიზაინსა და ყურადღებას თითოეული დეტალის მიმართ.' },
      { type: 'catalog', group: 'ukrainian', title: 'უკრაინული წარმოების სასახლეები - ფასები' },
      { type: 'contact', text: 'თუ არ იცით, როგორ შეარჩიოთ, ჩვენი კონსულტანტი დაგეხმარებათ. სასახლის ადგილზე მიტანა შესაძლებელია თბილისსა და რეგიონებში. დეტალებისთვის დაგვიკავშირდით:' },
    ],
  },
  en: {
    seo: {
      title: 'Ukrainian Coffins - Premium Collection | Ritual Service',
      description: 'Premium Ukrainian made coffins in walnut and chestnut and premium mixed-material models. Advice and delivery in Tbilisi and the regions.',
      keywords: 'Ukrainian coffins, premium coffins, walnut coffin, chestnut coffin, luxury coffins Tbilisi',
    },
    hero: {
      h1: 'Ukrainian Coffins - Premium Quality and Distinctive Design',
      imageAlt: 'Ukrainian coffins',
    },
    blocks: [
      { type: 'p', text: 'We offer premium Ukrainian made coffins, distinguished by refined design, exceptional materials and a high standard of craftsmanship.' },
      { type: 'p', text: 'The collection includes coffins made of top-quality walnut and chestnut, as well as premium mixed-material models.' },
      { type: 'p', text: 'Every model is created with traditional aesthetics and high manufacturing standards in mind - with meticulous finishing of every detail and materials of outstanding quality. It is the choice for those who value exceptional quality and refined design.' },
      { type: 'p', strong: true, text: 'This type of Ukrainian coffin has been used at the funerals of many well-known people, including the funeral of the Catholicos-Patriarch of Georgia.' },
      { type: 'highlight', text: 'Our premium collection brings together the finest materials, refined design and attention to every detail.' },
      { type: 'catalog', group: 'ukrainian', title: 'Ukrainian made coffins - prices' },
      { type: 'contact', text: 'If you are not sure how to choose, our consultant will help you. Coffins can be delivered in Tbilisi and the regions. For details, please call:' },
    ],
  },
  ru: {
    seo: {
      title: 'Украинские гробы - премиальная коллекция | Ритуал Сервис',
      description: 'Гробы украинского производства премиум-класса из ореха и каштана, премиальные модели из смешанных материалов. Консультация и доставка по Тбилиси и регионам.',
      keywords: 'украинские гробы, гробы премиум, гроб из ореха, гроб из каштана, элитные гробы Тбилиси',
    },
    hero: {
      h1: 'Украинские гробы - премиальное качество и особый дизайн',
      imageAlt: 'Украинские гробы',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем гробы украинского производства премиум-класса, которые отличаются изысканным дизайном, особыми материалами и высоким стандартом исполнения.' },
      { type: 'p', text: 'В коллекции представлены гробы из ореха и каштана высшего качества, а также премиальные модели из смешанных материалов.' },
      { type: 'p', text: 'Каждая модель создана с учетом традиционной эстетики и высоких производственных стандартов - с тщательной обработкой деталей и материалами исключительного качества. Это выбор для тех, кто ценит особое качество и изысканный дизайн.' },
      { type: 'p', strong: true, text: 'Гробы этого типа использовались на похоронах многих известных людей, в том числе на похоронах Католикоса-Патриарха Грузии.' },
      { type: 'highlight', text: 'Наша премиальная коллекция объединяет материалы высшего качества, изысканный дизайн и внимание к каждой детали.' },
      { type: 'catalog', group: 'ukrainian', title: 'Гробы украинского производства - цены' },
      { type: 'contact', text: 'Если вы не знаете, как выбрать, вам поможет наш консультант. Доставка гроба возможна по Тбилиси и регионам. За подробностями обращайтесь:' },
    ],
  },
};
