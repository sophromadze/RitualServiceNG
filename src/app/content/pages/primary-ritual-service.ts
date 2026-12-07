import { LocalizedPage } from '../types';

/**
 * /services/primary-ritual-service (RESTRUCTURE.md §3.1).
 * Parent of embalming-dressing, shrouds and refrigeration (Revision 2: those
 * are separate pages again). This page links to them (list items + teaser
 * cards) and does NOT target their keywords, so each keyword has one page.
 * Hero: supplied primary-service.png with a separate accessible service list.
 */
export const PRIMARY_RITUAL_SERVICE: LocalizedPage = {
  ka: {
    seo: {
      title: 'პირველადი სარიტუალო მომსახურება - ყველაფერი ერთი ზარით | რიტუალ სერვისი',
      description: 'სასახლის მიტანა, სარიტუალო მაცივარი, ბალზამირება, ჩაცმა, გრიმი, სუდარა და ხის ჯვრები - ყველაფერი ერთი ზარით. 24/7.',
      keywords: 'პირველადი სარიტუალო მომსახურება, პირველადი მომსახურება, სარიტუალო მომსახურება, სასახლის მიტანა, ხის ჯვარი, ხის ჯვრები, pirveladi saritualo momsaxureba',
    },
    hero: {
      h1: 'პირველადი სარიტუალო მომსახურება',
      subtitle: 'ყველა საჭირო სერვისი ერთ სივრცეში',
      image: '/images/primary-service/primary-service.png',
      imageAlt: 'პირველადი სარიტუალო მომსახურება - სასახლე, მაცივარი, ბალზამირება, ჩაცმა, გრიმი, სუდარა, ხის ჯვარი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ პირველადი სარიტუალო მომსახურების სრულ პაკეტს, რათა რთულ და ემოციურად მძიმე პერიოდში სხვადასხვა მომსახურების მოძიება და დამატებითი ორგანიზაციული საკითხების მოგვარება არ მოგიწიოთ.' },
      { type: 'p', text: 'ჩვენი გამოცდილი გუნდი უზრუნველყოფს ყველა აუცილებელი ნივთისა და მომსახურების დროულ მიწოდებას და ადგილზე ორგანიზებას.' },
      { type: 'h2', text: 'პირველადი მომსახურება მოიცავს' },
      {
        type: 'cards', items: [
          { pageId: 'coffins', title: 'სასახლის მიწოდება', text: 'თქვენ მიერ შერჩეული სასახლის ტრანსპორტირება და ადგილზე მიწოდება.' },
          { pageId: 'refrigeration', title: 'სასახლე მაცივარი', text: 'საჭიროების შემთხვევაში მაცივრის ადგილზე მიტანა და მომსახურება.' },
          { pageId: 'embalming-dressing', title: 'ბალზამირება', text: 'საჭიროებისამებრ შესაბამისი პროცედურის ჩატარება.' },
          { pageId: 'embalming-dressing', title: 'გარდაცვლილის ჩაცმა და მოწესრიგება', text: 'სათანადო მომზადება და მოწესრიგების სრული მომსახურება.' },
          { pageId: 'embalming-dressing', title: 'მაკიაჟი', text: 'გარდაცვლილის ვიზუალური მომზადება.' },
          { pageId: 'shrouds', title: 'სუდარა და ზეწარი', text: 'პირველადი სარიტუალო მომსახურებისთვის აუცილებელი ნივთები.' },
          { pageId: 'hand-cross', title: 'ხელის ხის ჯვარი', text: 'ხელის ხის ჯვრის შეთავაზება და ადგილზე მიწოდება.' },
        ],
      },
      { type: 'p', text: 'ჩვენი გუნდი ადგილზე მოაგვარებს ყველა ძირითად საკითხს - სასახლისა და მაცივრის მიწოდებიდან დაწყებული, გარდაცვლილის მომზადებითა და მოწესრიგებით დასრულებული.' },
      { type: 'highlight', text: 'ერთი ზარით მიიღებთ პირველადი სარიტუალო მომსახურებისთვის საჭირო ყველა ნივთსა და სერვისს - დაზოგავთ დროს და თავიდან აირიდებთ დამატებით საზრუნავს.' },
      { type: 'link', pageId: 'coffins', text: 'სასახლეები და ფასები' },
      {
        type: 'pages', title: 'დეტალურად თითოეული მომსახურების შესახებ', items: [
          { pageId: 'embalming-dressing', text: 'ბალზამირება, მაკიაჟი და გარდაცვლილის ჩაცმა - მომზადება დაკრძალვამდე.' },
          { pageId: 'shrouds', text: 'ტრადიციული, მინიმალისტური და სპეციალური დიზაინის სუდარა და ზეწარი.' },
          { pageId: 'refrigeration', text: 'სასახლე მაცივრის მიტანა და მომსახურება თბილისსა და რეგიონებში.' },
        ],
      },
    ],
  },
  en: {
    seo: {
      title: 'Primary Funeral Service - Everything With One Call | Ritual Service',
      description: 'Coffin delivery, funeral refrigerator, embalming, dressing, makeup, shroud and wooden crosses - everything with one call. 24/7.',
      keywords: 'primary funeral service, funeral service package, funeral services Tbilisi, coffin delivery, wooden cross, wooden crosses',
    },
    hero: {
      h1: 'Primary Funeral Service',
      subtitle: 'Everything You Need in One Place',
      image: '/images/primary-service/primary-service.png',
      imageAlt: 'Primary funeral service - coffin, refrigerator, embalming, dressing, makeup, shroud, wooden cross',
    },
    blocks: [
      { type: 'p', text: 'We offer a complete primary funeral service package, so that during a difficult and emotionally painful time you do not have to search for different services or deal with additional arrangements.' },
      { type: 'p', text: 'Our experienced team makes sure that everything necessary is delivered on time and arranged on site.' },
      { type: 'h2', text: 'The primary service includes' },
      {
        type: 'cards', items: [
          { pageId: 'coffins', title: 'Coffin delivery', text: 'Transportation and on-site delivery of the coffin you have chosen.' },
          { pageId: 'refrigeration', title: 'Funeral refrigerator', text: 'Delivery and servicing of a refrigerator on site when needed.' },
          { pageId: 'embalming-dressing', title: 'Embalming', text: 'The appropriate procedure, carried out as required.' },
          { pageId: 'embalming-dressing', title: 'Dressing and preparation of the deceased', text: 'Proper preparation and complete care of the deceased.' },
          { pageId: 'embalming-dressing', title: 'Makeup', text: 'Cosmetic preparation of the deceased.' },
          { pageId: 'shrouds', title: 'Shroud and sheet', text: 'The essential items for the primary funeral service.' },
          { pageId: 'hand-cross', title: 'Wooden hand cross', text: 'A wooden hand cross, delivered on site.' },
        ],
      },
      { type: 'p', text: 'Our team takes care of all the main tasks on site - from delivering the coffin and the refrigerator to preparing and dressing the deceased.' },
      { type: 'highlight', text: 'With one call you receive every item and service needed for the primary funeral service - saving time and sparing you additional worries.' },
      { type: 'link', pageId: 'coffins', text: 'Coffins and prices' },
      {
        type: 'pages', title: 'More about each service', items: [
          { pageId: 'embalming-dressing', text: 'Embalming, makeup and dressing - preparation of the deceased before the funeral.' },
          { pageId: 'shrouds', text: 'Traditional, minimalist and specially designed shrouds.' },
          { pageId: 'refrigeration', text: 'Delivery and servicing of a coffin refrigerator in Tbilisi and the regions.' },
        ],
      },
    ],
  },
  ru: {
    seo: {
      title: 'Первичные ритуальные услуги - всё одним звонком | Ритуал Сервис',
      description: 'Доставка гроба, ритуальный холодильник, бальзамирование, одевание, грим, саван и деревянные кресты - всё одним звонком. 24/7.',
      keywords: 'первичные ритуальные услуги, ритуальные услуги, ритуальные услуги Тбилиси, доставка гроба, деревянный крест, деревянные кресты',
    },
    hero: {
      h1: 'Первичные ритуальные услуги',
      subtitle: 'Всё необходимое в одном месте',
      image: '/images/primary-service/primary-service.png',
      imageAlt: 'Первичные ритуальные услуги - гроб, холодильник, бальзамирование, одевание, грим, саван, деревянный крест',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем полный пакет первичных ритуальных услуг, чтобы в трудный и эмоционально тяжелый период вам не пришлось искать разные услуги и решать дополнительные организационные вопросы.' },
      { type: 'p', text: 'Наша опытная команда обеспечивает своевременную доставку всего необходимого и организацию на месте.' },
      { type: 'h2', text: 'Первичное обслуживание включает' },
      {
        type: 'cards', items: [
          { pageId: 'coffins', title: 'Доставка гроба на место', text: 'Транспортировка и доставка выбранного вами гроба.' },
          { pageId: 'refrigeration', title: 'Ритуальный холодильник', text: 'При необходимости доставка холодильника на место и обслуживание.' },
          { pageId: 'embalming-dressing', title: 'Бальзамирование', text: 'Проведение необходимой процедуры по мере надобности.' },
          { pageId: 'embalming-dressing', title: 'Одевание и подготовка усопшего', text: 'Надлежащая подготовка и полный уход за усопшим.' },
          { pageId: 'embalming-dressing', title: 'Грим', text: 'Визуальная подготовка усопшего.' },
          { pageId: 'shrouds', title: 'Саван и простыня', text: 'Предметы, необходимые для первичного ритуального обслуживания.' },
          { pageId: 'hand-cross', title: 'Ручной деревянный крест', text: 'Ручной деревянный крест с доставкой на место.' },
        ],
      },
      { type: 'p', text: 'Наша команда решит на месте все основные вопросы - от доставки гроба и холодильника до подготовки и одевания усопшего.' },
      { type: 'highlight', text: 'Одним звонком вы получаете все предметы и услуги, необходимые для первичного ритуального обслуживания, - экономите время и избавляетесь от лишних забот.' },
      { type: 'link', pageId: 'coffins', text: 'Гробы и цены' },
      {
        type: 'pages', title: 'Подробнее о каждой услуге', items: [
          { pageId: 'embalming-dressing', text: 'Бальзамирование, грим и одевание - подготовка усопшего к похоронам.' },
          { pageId: 'shrouds', text: 'Традиционные, минималистичные саваны и саваны особого дизайна.' },
          { pageId: 'refrigeration', text: 'Доставка и обслуживание гроба-холодильника в Тбилиси и регионах.' },
        ],
      },
    ],
  },
};
