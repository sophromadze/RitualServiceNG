import { LocalizedPage } from '../types';

/** /services/grave-preparation - "საფლავის ამოჭრა" (C2). The new text is short; old details kept below. */
export const GRAVE_PREPARATION: LocalizedPage = {
  ka: {
    seo: {
      title: 'საფლავის ამოჭრა (სამარხის გაჭრა) | რიტუალ სერვისი',
      description: 'საფლავის ამოჭრა და დაკრძალვისთვის მომზადება - დროულად და პასუხისმგებლობით.',
      keywords: 'საფლავის ამოჭრა, სამარხის გაჭრა, საფლავის გაჭრა, საფლავის მომზადება, სამარხის მომზადება, samarxis gachra, saflavis gachra, saflavis momzadeba',
    },
    hero: {
      h1: 'საფლავის ამოჭრა და დაკრძალვისთვის მომზადება',
      image: '/images/samarxis-gachra.webp',
      imageAlt: 'საფლავის ამოჭრა',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საფლავის ამოჭრისა და დაკრძალვისთვის საჭირო სამუშაოების სრულ მომსახურებას.' },
      { type: 'p', text: 'ჩვენი გამოცდილი გუნდი საფლავს დაკრძალვისთვის დროულად და პასუხისმგებლობით მოამზადებს.' },
      { type: 'p', text: 'სამარხის მომზადება ითხოვს სიზუსტეს, გამოცდილებას და მაღალი პასუხისმგებლობის განცდას - და სწორედ ამას გთავაზობთ ჩვენ.' },
      { type: 'image', src: '/images/samarxis-gachra-2.webp', alt: 'სამარხის გაჭრა' },
      { type: 'h2', text: 'მომსახურების დეტალები' },
      {
        type: 'list', items: [
          'სამარხის გაჭრა საჭირო ზომების მიხედვით (ერთადგილიანი, ორადგილიანი, ოჯახური საფლავები)',
          'მიწის სწორად გათხრა, გადატანა და მოსწორება',
          'საჭიროების შემთხვევაში მდგრადი კონსტრუქციის მოწყობა (ბეტონის გადახურვა ან კედლები)',
          'დაკრძალვის დღეს დროული მზადყოფნა - ყველაფერი განსაზღვრულ დრომდე იქნება მოწესრიგებული',
        ],
      },
      { type: 'contact', text: 'დეტალური ინფორმაციის მისაღებად დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Grave Digging and Preparation | Ritual Service',
      description: 'Grave digging and preparation for the funeral - on time and with responsibility.',
      keywords: 'grave digging, grave preparation, digging a grave, burial preparation, Tbilisi cemetery',
    },
    hero: {
      h1: 'Grave Digging and Preparation for the Funeral',
      image: '/images/samarxis-gachra.webp',
      imageAlt: 'Grave digging',
    },
    blocks: [
      { type: 'p', text: 'We offer a complete service for digging the grave and all the work needed before the funeral.' },
      { type: 'p', text: 'Our experienced team prepares the grave for the funeral on time and with responsibility.' },
      { type: 'p', text: 'Preparing a grave requires precision, experience and a strong sense of responsibility - and that is exactly what we offer.' },
      { type: 'image', src: '/images/samarxis-gachra-2.webp', alt: 'Grave digging' },
      { type: 'h2', text: 'Service Details' },
      {
        type: 'list', items: [
          'Grave digging according to required dimensions (single, double, family graves)',
          'Proper excavation, transportation and leveling of soil',
          'Installation of durable construction when necessary (concrete covering or walls)',
          'Timely readiness on the day of burial - everything will be arranged before the specified time',
        ],
      },
      { type: 'contact', text: 'Contact us for detailed information' },
    ],
  },
  ru: {
    seo: {
      title: 'Копание могилы и подготовка к захоронению | Ритуал Сервис',
      description: 'Копание могилы и подготовка к захоронению - своевременно и ответственно.',
      keywords: 'копание могилы, выкопать могилу, подготовка могилы, подготовка к захоронению, Тбилиси',
    },
    hero: {
      h1: 'Копание могилы и подготовка к захоронению',
      image: '/images/samarxis-gachra.webp',
      imageAlt: 'Копание могилы',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем полный комплекс работ по копанию могилы и подготовке к захоронению.' },
      { type: 'p', text: 'Наша опытная команда своевременно и ответственно подготовит могилу к похоронам.' },
      { type: 'p', text: 'Подготовка могилы требует точности, опыта и высокого чувства ответственности - и именно это мы предлагаем.' },
      { type: 'image', src: '/images/samarxis-gachra-2.webp', alt: 'Копание могилы' },
      { type: 'h2', text: 'Детали обслуживания' },
      {
        type: 'list', items: [
          'Копание могилы согласно требуемым размерам (одиночные, двойные, семейные могилы)',
          'Правильная выемка, транспортировка и выравнивание грунта',
          'Установка прочной конструкции при необходимости (бетонное покрытие или стены)',
          'Своевременная готовность в день похорон - все будет устроено до указанного времени',
        ],
      },
      { type: 'contact', text: 'Свяжитесь с нами для получения подробной информации' },
    ],
  },
};
