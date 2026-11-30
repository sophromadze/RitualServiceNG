import { LocalizedPage } from '../types';

/** /services/sculptures - new page (C5). No photo yet -> media placeholder. */
export const SCULPTURES: LocalizedPage = {
  ka: {
    seo: {
      title: 'საფლავის ქანდაკებები და ინდივიდუალური ნამუშევრები | რიტუალ სერვისი',
      description: 'ქანდაკებები და დეკორატიული ნამუშევრები თქვენი სურვილითა და ინდივიდუალური დიზაინით.',
      keywords: 'ქანდაკებები, საფლავის ქანდაკება, ქანდაკება საფლავზე, დეკორატიული ნამუშევრები, ინდივიდუალური დიზაინი, qandakebebi, saflavis qandakeba',
    },
    hero: {
      h1: 'ქანდაკებები და ინდივიდუალური ნამუშევრები',
      imageAlt: 'საფლავის ქანდაკებები',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ სხვადასხვა სახის ქანდაკებებსა და დეკორატიულ ნამუშევრებს. ვამზადებთ თქვენს სურვილსა და ინდივიდუალურ დიზაინზე მორგებულ ნამუშევრებს.' },
      { type: 'p', text: 'შესაძლებელია სასურველი ფორმის, ზომისა და დიზაინის შერჩევა.' },
    ],
  },
  en: {
    seo: {
      title: 'Grave Sculptures and Custom Works | Ritual Service',
      description: 'Sculptures and decorative works made to your wishes and an individual design.',
      keywords: 'grave sculptures, memorial sculpture, cemetery sculpture, decorative works, custom design, Tbilisi',
    },
    hero: {
      h1: 'Sculptures and Custom Works',
      imageAlt: 'Grave sculptures',
    },
    blocks: [
      { type: 'p', text: 'We offer sculptures and decorative works of various kinds, made to your wishes and an individual design.' },
      { type: 'p', text: 'You can choose the shape, size and design you prefer.' },
    ],
  },
  ru: {
    seo: {
      title: 'Скульптуры на могилу и индивидуальные работы | Ритуал Сервис',
      description: 'Скульптуры и декоративные работы по вашему желанию и индивидуальному дизайну.',
      keywords: 'скульптуры на могилу, надгробная скульптура, памятник скульптура, декоративные работы, индивидуальный дизайн, Тбилиси',
    },
    hero: {
      h1: 'Скульптуры и индивидуальные работы',
      imageAlt: 'Скульптуры на могилу',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем скульптуры и декоративные работы разных видов и изготавливаем их по вашему желанию и индивидуальному дизайну.' },
      { type: 'p', text: 'Можно выбрать желаемую форму, размер и дизайн.' },
    ],
  },
};
