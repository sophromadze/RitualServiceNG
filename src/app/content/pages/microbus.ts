import { LocalizedPage } from '../types';

/**
 * /services/microbus - restored in Revision 2 (was merged into hall).
 * Old text + SEO from git 579064e; the client's new line (organised guest
 * transport, together with the memorial reception hall) is added.
 * Breadcrumb: Services › Memorial reception hall › this page.
 */
export const MICROBUS: LocalizedPage = {
  ka: {
    seo: {
      title: 'მარშუტკა - რიტუალ სერვისი',
      description: 'დამკრძალავი ბიურო რიტუალ სერვისი გთავაზობთ მარშუტკის მომსახურების სერვისს. სტუმრების უსაფრთხო და კომფორტული გადაყვანა.',
      keywords: 'მარშუტკა, marshutka, microbus service',
    },
    hero: {
      h1: 'სტუმრების ტრანსპორტირება',
      image: '/images/marshutka.webp',
      imageAlt: 'სტუმრების ტრანსპორტირება',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ მარშუტკის მომსახურების სერვისს. სტუმრების უსაფრთხო და კომფორტული გადაყვანა.' },
      { type: 'p', text: 'სტუმრების ორგანიზებული ტრანსპორტირება სასურველი მიმართულებით - საქელეხო დარბაზთან ერთად, ერთ მომსახურებაში.' },
      { type: 'h2', text: 'გთავაზობთ მარშუტკის მომსახურებას სტუმრების გადასაყვანად დაკრძალვის დღეს' },
      {
        type: 'list', items: [
          'კომფორტული და თანამედროვე სტილის მარშუტკა',
          'უსაფრთხო მგზავრობა ნებისმიერ მანძილზე',
          'დროული და სანდო მომსახურება',
          'მომსახურება თბილისსა და რეგიონებში',
        ],
      },
      { type: 'link', pageId: 'hall', text: 'საქელეხო დარბაზი და სტუმრების ტრანსპორტირება' },
      { type: 'contact', text: 'დაგვიკავშირდით და ჩვენ ვიზრუნებთ სტუმართა მარტივ და უსაფრთხო გადაადგილებაზე. 24/7 გამოძახება.' },
    ],
  },
  en: {
    seo: {
      title: 'Minibus - Ritual Service',
      description: 'Funeral Bureau Ritual Service offers minibus service. Safe and comfortable transportation of guests.',
      keywords: 'მარშუტკა, marshutka, microbus service',
    },
    hero: {
      h1: 'Guest Transportation',
      image: '/images/marshutka.webp',
      imageAlt: 'Minibus',
    },
    blocks: [
      { type: 'p', text: 'Funeral Bureau {BRAND} offers minibus service. Safe and comfortable transportation of guests.' },
      { type: 'p', text: 'Organised transportation of guests to the destination of your choice - together with the memorial reception hall, in one service.' },
      { type: 'h2', text: 'We offer minibus service for transporting guests on the day of burial' },
      {
        type: 'list', items: [
          'Comfortable and modern style minibus',
          'Safe travel to any distance',
          'Timely and reliable service',
          'Service in Tbilisi and regions',
        ],
      },
      { type: 'link', pageId: 'hall', text: 'Memorial reception hall and guest transportation' },
      { type: 'contact', text: 'Contact us and we will take care of easy and safe movement of guests. 24/7 call service.' },
    ],
  },
  ru: {
    seo: {
      title: 'Маршрутка - Ритуал Сервис',
      description: 'Похоронное бюро Ритуал Сервис предлагает услуги маршрутки. Безопасная и комфортная перевозка гостей.',
      keywords: 'მარშუტკა, marshutka, microbus service',
    },
    hero: {
      h1: 'Перевозка гостей',
      image: '/images/marshutka.webp',
      imageAlt: 'Маршрутка',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает услуги маршрутки. Безопасная и комфортная перевозка гостей.' },
      { type: 'p', text: 'Организованная перевозка гостей в нужном направлении - вместе с залом для поминок, в одной услуге.' },
      { type: 'h2', text: 'Предлагаем услуги маршрутки для перевозки гостей в день похорон' },
      {
        type: 'list', items: [
          'Комфортная и современная маршрутка',
          'Безопасное путешествие на любое расстояние',
          'Своевременное и надежное обслуживание',
          'Обслуживание в Тбилиси и регионах',
        ],
      },
      { type: 'link', pageId: 'hall', text: 'Зал для поминок и перевозка гостей' },
      { type: 'contact', text: 'Свяжитесь с нами, и мы позаботимся о легком и безопасном передвижении гостей. Вызов 24/7.' },
    ],
  },
};
