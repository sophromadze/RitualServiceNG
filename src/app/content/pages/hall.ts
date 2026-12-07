import { LocalizedPage } from '../types';

/**
 * /services/hall - "საქელეხო დარბაზი" (memorial reception hall), formerly
 * "დარბაზი" (RESTRUCTURE.md §3.5) + the old hall page's text (Revision 2).
 * Parent of /services/microbus (own page again): links to it and does not
 * target the minibus keywords.
 */
export const HALL: LocalizedPage = {
  ka: {
    seo: {
      title: 'საქელეხო დარბაზი - დარბაზი ქელეხისთვის | რიტუალ სერვისი',
      description: 'სრულად აღჭურვილი საქელეხო დარბაზი (საბანკეტო დარბაზი) სტუმრების მისაღებად დაკრძალვის შემდეგ. წინასწარი დაჯავშნით.',
      keywords: 'საქელეხო დარბაზი, ქელეხი, დარბაზი ქელეხისთვის, საბანკეტო დარბაზი, დარბაზი, sakelexo sivrce, darbazi, sabanketo darbazi, hall service',
    },
    hero: {
      h1: 'საქელეხო დარბაზი და სტუმრების ტრანსპორტირება',
      image: '/images/saqelexo-darbazi1.jpeg',
      imageAlt: 'საქელეხო დარბაზი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საქელეხო დარბაზსა და სტუმრების ტრანსპორტირებას, რათა დაკრძალვის შემდგომი ღონისძიების ორგანიზება თქვენთვის მაქსიმალურად მარტივი და კომფორტული იყოს.' },
      { type: 'h2', text: 'მომსახურება მოიცავს' },
      {
        type: 'list', items: [
          { title: 'საქელეხო დარბაზი', text: 'კეთილმოწყობილი გარემო სტუმრების მისაღებად და საქელეხო სუფრის ორგანიზებისთვის.' },
          { pageId: 'microbus', title: 'მარშრუტკის მომსახურება', text: 'სტუმრების ორგანიზებული ტრანსპორტირება სასურველი მიმართულებით.' },
        ],
      },
      { type: 'p', text: 'ჩვენ ვიზრუნებთ როგორც დარბაზზე, ისე სტუმრების გადაადგილებაზე, რომ ოჯახს საორგანიზაციო საზრუნავი შევუმსუბუქოთ.' },
      { type: 'highlight', text: 'საქელეხო დარბაზი და ტრანსპორტირება ერთ მომსახურებაში - ყველაფერი თქვენი კომფორტისთვის.' },
      { type: 'image', src: '/images/sabanketo-darbazi.webp', alt: 'საქელეხო დარბაზი - გაშლილი სუფრები' },
      { type: 'h2', text: 'საქელეხო დარბაზი (საბანკეტო დარბაზი)' },
      { type: 'p', text: 'გთავაზობთ სრულად აღჭურვილ საქელეხო დარბაზს, სადაც შეგიძლიათ შეხვდეთ და მიიღოთ სტუმრები დაკრძალვის შემდეგ მშვიდ, მოწესრიგებულ და სოლიდურ გარემოში.' },
      {
        type: 'list', items: [
          'კომფორტული დარბაზი',
          'ყველა საჭირო ინფრასტრუქტურით უზრუნველყოფილი',
          'მოსახერხებელი მდებარეობა',
          '24/7 წვდომა და მომსახურება',
        ],
      },
      {
        type: 'pages', items: [
          { pageId: 'microbus', text: 'კომფორტული და თანამედროვე მარშუტკა სტუმრების გადასაყვანად დაკრძალვის დღეს - თბილისსა და რეგიონებში.' },
        ],
      },
      { type: 'contact', text: 'ჩვენი საქელეხო დარბაზი შექმნილია იმისთვის, რომ ამ მძიმე წუთებში ყველა სერვისი ერთ დარბაზში მიიღოთ. წინასწარ დაჯავშნა აუცილებელია - დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Memorial Reception Hall - Hall for the Funeral Meal | Ritual Service',
      description: 'A fully equipped memorial reception hall (banquet hall) to receive guests after the funeral. Advance booking required.',
      keywords: 'memorial reception hall, funeral reception, memorial meal hall, banquet hall, hall, Tbilisi',
    },
    hero: {
      h1: 'Memorial Reception Hall and Guest Transportation',
      image: '/images/saqelexo-darbazi1.jpeg',
      imageAlt: 'Memorial reception hall',
    },
    blocks: [
      { type: 'p', text: 'We offer a memorial reception hall and transportation for your guests, so that organising the gathering after the funeral is as simple and comfortable as possible for you.' },
      { type: 'h2', text: 'The service includes' },
      {
        type: 'list', items: [
          { title: 'Memorial reception hall', text: 'a well-appointed hall to receive guests and hold the memorial meal.' },
          { pageId: 'microbus', title: 'Minibus service', text: 'organised transportation of guests to the destination of your choice.' },
        ],
      },
      { type: 'p', text: 'We take care of both the venue and your guests\' transport, to ease the family\'s organisational burden.' },
      { type: 'highlight', text: 'Memorial reception hall and transportation in one service - everything for your comfort.' },
      { type: 'image', src: '/images/sabanketo-darbazi.webp', alt: 'Memorial reception hall with set tables' },
      { type: 'h2', text: 'Memorial reception hall (banquet hall)' },
      { type: 'p', text: 'We offer a fully equipped memorial reception hall where you can meet and receive guests after the funeral in a peaceful, orderly and dignified environment.' },
      {
        type: 'list', items: [
          'Comfortable hall',
          'Equipped with all necessary infrastructure',
          'Convenient location',
          '24/7 access and service',
        ],
      },
      {
        type: 'pages', items: [
          { pageId: 'microbus', text: 'A comfortable, modern minibus for your guests on the day of the funeral - in Tbilisi and the regions.' },
        ],
      },
      { type: 'contact', text: 'Our hall is designed so that in these difficult moments you can receive all services in one hall. Advance booking is required - contact us at' },
    ],
  },
  ru: {
    seo: {
      title: 'Зал для поминок - банкетный зал | Ритуал Сервис',
      description: 'Полностью оборудованный зал для поминок (банкетный зал) для приема гостей после похорон. По предварительной записи.',
      keywords: 'зал для поминок, поминки, поминальный обед, банкетный зал, зал, Тбилиси',
    },
    hero: {
      h1: 'Зал для поминок и перевозка гостей',
      image: '/images/saqelexo-darbazi1.jpeg',
      imageAlt: 'Зал для поминок',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем зал для поминок и перевозку гостей, чтобы организация мероприятия после похорон была для вас максимально простой и удобной.' },
      { type: 'h2', text: 'Услуга включает' },
      {
        type: 'list', items: [
          { title: 'Зал для поминок', text: 'благоустроенное помещение для приема гостей и организации поминального стола.' },
          { pageId: 'microbus', title: 'Маршрутка', text: 'организованная перевозка гостей в нужном направлении.' },
        ],
      },
      { type: 'p', text: 'Мы позаботимся и о зале, и о передвижении гостей, чтобы облегчить семье организационные хлопоты.' },
      { type: 'highlight', text: 'Зал для поминок и перевозка гостей в одной услуге - всё для вашего удобства.' },
      { type: 'image', src: '/images/sabanketo-darbazi.webp', alt: 'Зал для поминок с накрытыми столами' },
      { type: 'h2', text: 'Зал для поминок (банкетный зал)' },
      { type: 'p', text: 'Мы предлагаем полностью оборудованный зал для поминок, где вы можете встретить и принять гостей после похорон в спокойной, упорядоченной и достойной обстановке.' },
      {
        type: 'list', items: [
          'Комфортный зал',
          'Обеспечено всей необходимой инфраструктурой',
          'Удобное расположение',
          '24/7 доступ и обслуживание',
        ],
      },
      {
        type: 'pages', items: [
          { pageId: 'microbus', text: 'Комфортная современная маршрутка для гостей в день похорон - по Тбилиси и регионам.' },
        ],
      },
      { type: 'contact', text: 'Наш зал создан для того, чтобы в эти тяжелые моменты вы могли получить все услуги в одном зале. Предварительное бронирование обязательно - свяжитесь с нами по номеру' },
    ],
  },
};
