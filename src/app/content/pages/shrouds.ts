import { LocalizedPage } from '../types';

/**
 * /products/shrouds - restored in Revision 2 (was merged into
 * primary-ritual-service). The URL stays under /products/; breadcrumb:
 * Services › Primary funeral service › this page.
 * Old text + SEO from git 579064e; the client's "shroud and sheet" line added.
 */
export const SHROUDS: LocalizedPage = {
  ka: {
    seo: {
      title: 'სუდარა და ზეწარი - რიტუალ სერვისი',
      description: 'ბუნებრივი მასალების სუდარა - {PRICE:shroud} ₾, ზეწარი - {PRICE:sheet} ₾. დახმარება შერჩევაში და ადგილზე მიტანა თბილისსა და რეგიონებში.',
      keywords: 'სუდარა და ზეწარი, sudarebi, ბამბის სუდარა და ზეწარი, shrouds',
    },
    hero: {
      h1: 'სუდარა და ზეწარი',
      image: '/images/sudarebi.webp',
      imageAlt: 'სუდარა და ზეწარი',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ სუდარასა და ზეწარს. სუდარა არის ქრისტიანული წესის განუყოფელი ნაწილი - ის მიცვალებულს ფარავს როგორც სიმშვიდისა და სიწმინდის ნიშანი.' },
      { type: 'p', text: 'ჩვენ გთავაზობთ: ტრადიციულ და რბილ ქსოვილზე დამზადებულ სუდარასა და ზეწარს, ჯვრით, გამოსახულებით ან მინიმალისტური დიზაინით, სხვადასხვა ზომა და საფასო კატეგორია, ადგილზე მიტანა დაკრძალვამდე.' },
      { type: 'p', text: 'სუდარა და ზეწარი პირველადი სარიტუალო მომსახურებისთვის აუცილებელი ნივთებია - მათ პირველად მომსახურებასთან ერთად ადგილზე მოგაწვდით.' },
      { type: 'h2', text: 'სუდარა არ არის მხოლოდ გადასაფარებელი - ის რწმენის და უკანასკნელი გზის სიმბოლოა.' },
      {
        type: 'cards', items: [
          { title: 'ტრადიციული', text: 'რბილ ქსოვილზე დამზადებული სუდარა და ზეწარი ჯვრით და გამოსახულებით.' },
          { title: 'მინიმალისტური', text: 'მინიმალისტური დიზაინის სუდარა და ზეწარი ხარისხიანი ქსოვილით.' },
          { title: 'სპეციალური', text: 'სპეციალური დიზაინის სუდარა და ზეწარი ინდივიდუალური მოთხოვნებისთვის.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'სუდარა და ზეწარი პირველადი სარიტუალო მომსახურების ნაწილია' },
      { type: 'p', text: 'თუ არ იცით, როგორ შეარჩიოთ - ჩვენი კონსულტანტი დაგეხმარებათ არჩევანში.' },
      { type: 'contact', text: 'ადგილზე მიტანა შესაძლებელია თბილისში და რეგიონებში. დეტალური ინფორმაციისთვის დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Shrouds - Ritual Service',
      description: 'Shrouds of natural materials - {PRICE:shroud} GEL, sheet - {PRICE:sheet} GEL. Help choosing and on-site delivery in Tbilisi and the regions.',
      keywords: 'სუდარა და ზეწარი, sudarebi, ბამბის სუდარა და ზეწარი, shrouds',
    },
    hero: {
      h1: 'Shrouds',
      image: '/images/sudarebi.webp',
      imageAlt: 'Shrouds',
    },
    blocks: [
      { type: 'p', text: 'Funeral bureau {BRAND} offers shrouds. The shroud is an integral part of Christian tradition - it covers the deceased as a sign of peace and holiness.' },
      { type: 'p', text: 'We offer: traditional and soft fabric shrouds, with cross, image or minimalist design, various sizes and price categories, on-site delivery before burial.' },
      { type: 'p', text: 'The shroud and the sheet are essential items of the primary funeral service - we deliver them on site together with the primary service.' },
      { type: 'h2', text: 'A shroud is not just a covering - it is a symbol of faith and the final journey.' },
      {
        type: 'cards', items: [
          { title: 'Traditional', text: 'Shrouds made of soft fabric with cross and image.' },
          { title: 'Minimalist', text: 'Minimalist design shrouds with quality fabric.' },
          { title: 'Special', text: 'Special design shrouds for individual requirements.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'The shroud and sheet are part of the primary funeral service' },
      { type: 'p', text: 'If you don\'t know how to choose - our consultant will help you with the selection.' },
      { type: 'contact', text: 'On-site delivery is available in Tbilisi and regions. Contact us for detailed information at' },
    ],
  },
  ru: {
    seo: {
      title: 'Саваны - Ритуал Сервис',
      description: 'Саваны из натуральных материалов - {PRICE:shroud} лари, простыня - {PRICE:sheet} лари. Помощь в выборе и доставка по Тбилиси и регионам.',
      keywords: 'სუდარა და ზეწარი, sudarebi, ბამბის სუდარა და ზეწარი, shrouds',
    },
    hero: {
      h1: 'Саваны',
      image: '/images/sudarebi.webp',
      imageAlt: 'Саваны',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает саваны. Саван является неотъемлемой частью христианской традиции - он покрывает усопшего как знак мира и святости.' },
      { type: 'p', text: 'Мы предлагаем: традиционные и мягкие тканевые саваны, с крестом, изображением или минималистичным дизайном, различные размеры и ценовые категории, доставка на место до похорон.' },
      { type: 'p', text: 'Саван и простыня - необходимые предметы первичного ритуального обслуживания: мы доставим их на место вместе с первичным обслуживанием.' },
      { type: 'h2', text: 'Саван - это не просто покрывало, это символ веры и последнего пути.' },
      {
        type: 'cards', items: [
          { title: 'Традиционные', text: 'Саваны из мягкой ткани с крестом и изображением.' },
          { title: 'Минималистичные', text: 'Минималистичные саваны с качественной тканью.' },
          { title: 'Специальные', text: 'Саваны специального дизайна для индивидуальных требований.' },
        ],
      },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Саван и простыня входят в первичные ритуальные услуги' },
      { type: 'p', text: 'Если вы не знаете, как выбрать, - наш консультант поможет вам с выбором.' },
      { type: 'contact', text: 'Доставка на место доступна в Тбилиси и регионах. Свяжитесь с нами для подробной информации по номеру' },
    ],
  },
};
