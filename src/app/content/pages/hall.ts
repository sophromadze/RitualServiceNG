import { LocalizedPage } from '../types';

/**
 * /services/hall - "საქელეხო სივრცე" (memorial reception hall), formerly
 * "დარბაზი" (RESTRUCTURE.md §3.5). Also takes over /services/microbus (301).
 */
export const HALL: LocalizedPage = {
  ka: {
    seo: {
      title: 'საქელეხო სივრცე (დარბაზი ქელეხისთვის) და მარშრუტკა | რიტუალ სერვისი',
      description: 'კეთილმოწყობილი საქელეხო სივრცე და სტუმრების ტრანსპორტირება მარშრუტკით.',
      keywords: 'საქელეხო სივრცე, ქელეხი, დარბაზი ქელეხისთვის, საბანკეტო დარბაზი, დარბაზი, მარშუტკა, მარშრუტკა, სტუმრების ტრანსპორტირება, sakelexo sivrce, darbazi, sabanketo darbazi, marshutka',
    },
    hero: {
      h1: 'საქელეხო სივრცე და სტუმრების ტრანსპორტირება',
      image: '/images/sabanketo-darbazi.webp',
      imageAlt: 'საქელეხო სივრცე',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საქელეხო სივრცესა და სტუმრების ტრანსპორტირებას, რათა დაკრძალვის შემდგომი ღონისძიების ორგანიზება თქვენთვის მაქსიმალურად მარტივი და კომფორტული იყოს.' },
      { type: 'h2', text: 'მომსახურება მოიცავს' },
      {
        type: 'list', items: [
          { title: 'საქელეხო სივრცე', text: 'კეთილმოწყობილი გარემო სტუმრების მისაღებად და საქელეხო სუფრის ორგანიზებისთვის.' },
          { title: 'მარშრუტკის მომსახურება', text: 'სტუმრების ორგანიზებული ტრანსპორტირება სასურველი მიმართულებით.' },
        ],
      },
      { type: 'p', text: 'ჩვენ ვიზრუნებთ როგორც სივრცეზე, ისე სტუმრების გადაადგილებაზე, რომ ოჯახს საორგანიზაციო საზრუნავი შევუმსუბუქოთ.' },
      { type: 'highlight', text: 'საქელეხო სივრცე და ტრანსპორტირება ერთ მომსახურებაში - ყველაფერი თქვენი კომფორტისთვის.' },
      {
        type: 'legacy', title: 'დეტალურად მომსახურების შესახებ', items: [
          {
            title: 'საქელეხო სივრცე (საბანკეტო დარბაზი)',
            image: '/images/sabanketo-darbazi.webp',
            imageAlt: 'საბანკეტო დარბაზი ქელეხისთვის',
            paragraphs: [
              'სივრცე სრულად არის აღჭურვილი, რომ დაკრძალვის შემდეგ სტუმრები მშვიდ, მოწესრიგებულ და ღირსეულ გარემოში მიიღოთ. სივრცე წინასწარ უნდა დაჯავშნოთ - დაგვიკავშირდით: {PHONE}.',
            ],
          },
          {
            title: 'მარშრუტკა სტუმრებისთვის',
            image: '/images/marshutka.webp',
            imageAlt: 'მარშრუტკა სტუმრების გადასაყვანად',
            paragraphs: [
              'დაკრძალვის დღეს სტუმრებს კომფორტული და თანამედროვე მარშრუტკით გადავიყვანთ - უსაფრთხოდ, დროულად და ნებისმიერ მანძილზე, თბილისსა და რეგიონებში.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    seo: {
      title: 'Memorial Reception Hall and Minibus for Guests | Ritual Service',
      description: 'A well-appointed memorial reception hall and transportation of guests by minibus.',
      keywords: 'memorial reception hall, funeral reception, memorial meal hall, banquet hall, hall, minibus, guest transportation, Tbilisi',
    },
    hero: {
      h1: 'Memorial Reception Hall and Guest Transportation',
      image: '/images/sabanketo-darbazi.webp',
      imageAlt: 'Memorial reception hall',
    },
    blocks: [
      { type: 'p', text: 'We offer a memorial reception hall and transportation for your guests, so that organising the gathering after the funeral is as simple and comfortable as possible for you.' },
      { type: 'h2', text: 'The service includes' },
      {
        type: 'list', items: [
          { title: 'Memorial reception hall', text: 'a well-appointed space to receive guests and hold the memorial meal.' },
          { title: 'Minibus service', text: 'organised transportation of guests to the destination of your choice.' },
        ],
      },
      { type: 'p', text: 'We take care of both the venue and your guests\' transport, to ease the family\'s organisational burden.' },
      { type: 'highlight', text: 'Memorial reception hall and transportation in one service - everything for your comfort.' },
      {
        type: 'legacy', title: 'More about the service', items: [
          {
            title: 'Memorial reception hall (banquet hall)',
            image: '/images/sabanketo-darbazi.webp',
            imageAlt: 'Banquet hall for the memorial meal',
            paragraphs: [
              'The hall is fully equipped so that after the funeral you can receive guests in a calm, orderly and dignified setting. Advance booking is required - please call {PHONE}.',
            ],
          },
          {
            title: 'Minibus for guests',
            image: '/images/marshutka.webp',
            imageAlt: 'Minibus for guests',
            paragraphs: [
              'On the day of the funeral we take your guests in a comfortable, modern minibus - safely, on time and over any distance, in Tbilisi and the regions.',
            ],
          },
        ],
      },
    ],
  },
  ru: {
    seo: {
      title: 'Зал для поминок и маршрутка для гостей | Ритуал Сервис',
      description: 'Благоустроенный зал для поминок и перевозка гостей на маршрутке.',
      keywords: 'зал для поминок, поминки, поминальный обед, банкетный зал, зал, маршрутка, перевозка гостей, Тбилиси',
    },
    hero: {
      h1: 'Зал для поминок и перевозка гостей',
      image: '/images/sabanketo-darbazi.webp',
      imageAlt: 'Зал для поминок',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем зал для поминок и перевозку гостей, чтобы организация мероприятия после похорон была для вас максимально простой и удобной.' },
      { type: 'h2', text: 'Услуга включает' },
      {
        type: 'list', items: [
          { title: 'Зал для поминок', text: 'благоустроенное помещение для приема гостей и организации поминального стола.' },
          { title: 'Маршрутка', text: 'организованная перевозка гостей в нужном направлении.' },
        ],
      },
      { type: 'p', text: 'Мы позаботимся и о помещении, и о передвижении гостей, чтобы облегчить семье организационные хлопоты.' },
      { type: 'highlight', text: 'Зал для поминок и перевозка гостей в одной услуге - всё для вашего удобства.' },
      {
        type: 'legacy', title: 'Подробнее об услуге', items: [
          {
            title: 'Зал для поминок (банкетный зал)',
            image: '/images/sabanketo-darbazi.webp',
            imageAlt: 'Банкетный зал для поминок',
            paragraphs: [
              'Зал полностью оборудован, чтобы после похорон вы могли принять гостей в спокойной, упорядоченной и достойной обстановке. Зал необходимо бронировать заранее - звоните: {PHONE}.',
            ],
          },
          {
            title: 'Маршрутка для гостей',
            image: '/images/marshutka.webp',
            imageAlt: 'Маршрутка для перевозки гостей',
            paragraphs: [
              'В день похорон мы перевезем гостей на комфортной современной маршрутке - безопасно, вовремя и на любое расстояние, по Тбилиси и регионам.',
            ],
          },
        ],
      },
    ],
  },
};
