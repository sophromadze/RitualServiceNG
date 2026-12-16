import { LocalizedPage } from '../types';

/**
 * /services/embalming-dressing - restored in Revision 2 (it was merged into
 * primary-ritual-service and 301-redirected in Revision 1).
 * Old text + SEO from the pre-restructure page (git 579064e); the client's new
 * lines about embalming, dressing and makeup are merged into the list.
 * Breadcrumb: Services › Primary funeral service › this page.
 */
export const EMBALMING_DRESSING: LocalizedPage = {
  ka: {
    seo: {
      title: 'ბალზამირება, გრიმი, ჩაცმა - რიტუალ სერვისი',
      description: 'რიტუალ სერვისი გთავაზობთ პროფესიონალურ მოსამზადებელ მომსახურებას დაკრძალვამდე: ბალზამირება - {PRICE:embalming} ₾, ჩაცმა - {PRICE:dressing} ₾. 24/7.',
      keywords: 'ბალზამირება, გრიმი, ჩაცმა, balzamireba, grimi, chacma, embalming makeup dressing',
    },
    hero: {
      h1: 'ბალზამირება, გრიმი, ჩაცმა',
      image: '/images/balzamireba.webp',
      imageAlt: 'ბალზამირება, გრიმი, ჩაცმა',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ პროფესიონალურ მოსამზადებელ მომსახურებას დაკრძალვამდე.' },
      { type: 'h2', text: 'მიცვალებულის სრული მომზადება, მოწესრიგება დაკრძალვამდე:' },
      {
        type: 'list', items: [
          { title: 'ბალზამირება', text: 'საჭიროებისამებრ შესაბამისი პროცედურის ჩატარება. ბალზამირების პროცესს ჩვენი გუნდის წევრი ექიმი უზრუნველყოფს - სხეულის ღირსეული შენარჩუნება დროის გადავადების მიზნით.' },
          { title: 'გრიმი', text: 'გარდაცვლილის ვიზუალური მომზადება - სახის მსუბუქი აღდგენა საჭიროების შემთხვევაში.' },
          { title: 'გარდაცვლილის ჩაცმა და მოწესრიგება', text: 'სათანადო მომზადება და მოწესრიგების სრული მომსახურება.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'ბალზამირება, გრიმი და ჩაცმა პირველადი სარიტუალო მომსახურების ნაწილია' },
      { type: 'contact', text: 'მძიმე წუთებში ჩვენ ვიზრუნებთ ყველა დეტალზე - სრული სანდოობით. მომსახურება 24/7, მთელი საქართველოს მასშტაბით. დეტალური ინფორმაციის მისაღებად დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Embalming, Makeup, Dressing - Ritual Service',
      description: 'Ritual Service offers professional preparatory services before burial: embalming - {PRICE:embalming} GEL, dressing - {PRICE:dressing} GEL. 24/7.',
      keywords: 'ბალზამირება, გრიმი, ჩაცმა, balzamireba, grimi, chacma, embalming makeup dressing',
    },
    hero: {
      h1: 'Embalming, Makeup, Dressing',
      image: '/images/balzamireba.webp',
      imageAlt: 'Embalming, Makeup, Dressing',
    },
    blocks: [
      { type: 'p', text: 'Funeral Bureau {BRAND} offers professional preparatory services before burial.' },
      { type: 'h2', text: 'Complete preparation and arrangement of the deceased before burial:' },
      {
        type: 'list', items: [
          { title: 'Embalming', text: 'The appropriate procedure, carried out as required. Embalming is performed by a doctor on our team - dignified preservation of the body when the funeral has to be delayed.' },
          { title: 'Makeup', text: 'Cosmetic preparation of the deceased - light restoration of the face if necessary.' },
          { title: 'Dressing and preparation of the deceased', text: 'Proper preparation and complete care of the deceased.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Embalming, makeup and dressing are part of the primary funeral service' },
      { type: 'contact', text: 'In difficult moments, we take care of every detail - with complete reliability. Service 24/7 throughout Georgia. Contact us for detailed information' },
    ],
  },
  ru: {
    seo: {
      title: 'Бальзамирование, макияж, одевание - Ритуал Сервис',
      description: 'Ритуал Сервис: профессиональные подготовительные услуги перед захоронением. Бальзамирование - {PRICE:embalming} лари, одевание - {PRICE:dressing} лари. 24/7.',
      keywords: 'ბალზამირება, გრიმი, ჩაცმა, balzamireba, grimi, chacma, embalming makeup dressing',
    },
    hero: {
      h1: 'Бальзамирование, макияж, одевание',
      image: '/images/balzamireba.webp',
      imageAlt: 'Бальзамирование, макияж, одевание',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает профессиональные подготовительные услуги перед захоронением.' },
      { type: 'h2', text: 'Полная подготовка и приведение в порядок усопшего перед захоронением:' },
      {
        type: 'list', items: [
          { title: 'Бальзамирование', text: 'Проведение необходимой процедуры по мере надобности. Бальзамирование проводит врач нашей команды - достойное сохранение тела, когда похороны приходится отложить.' },
          { title: 'Грим', text: 'Визуальная подготовка усопшего - легкое восстановление лица при необходимости.' },
          { title: 'Одевание и приведение в порядок усопшего', text: 'Надлежащая подготовка и полный уход за усопшим.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Бальзамирование, грим и одевание входят в первичные ритуальные услуги' },
      { type: 'contact', text: 'В тяжелые моменты мы заботимся о каждой детали - с полной надежностью. Обслуживание 24/7 по всей Грузии. Свяжитесь с нами для получения подробной информации' },
    ],
  },
};
