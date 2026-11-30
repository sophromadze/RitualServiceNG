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
      {
        type: 'legacy', title: 'მომსახურების დეტალები', items: [
          {
            title: 'რას მოიცავს სამარხის გაჭრა',
            image: '/images/samarxis-gachra-2.webp',
            imageAlt: 'სამარხის გაჭრა',
            paragraphs: [
              'სამარხს საჭირო ზომის მიხედვით ვჭრით - ერთადგილიანს, ორადგილიანს ან ოჯახურს. მიწას სწორად ვთხრით, გადაგვაქვს და ვასწორებთ, საჭიროების შემთხვევაში კი ვაწყობთ მდგრად კონსტრუქციას (ბეტონის გადახურვას ან კედლებს).',
              'დაკრძალვის დღეს ყველაფერი დროულად, დათქმულ დრომდე იქნება მზად - ტრადიციული და რელიგიური წესების გათვალისწინებით.',
            ],
          },
        ],
      },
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
      {
        type: 'legacy', title: 'Service details', items: [
          {
            title: 'What grave digging includes',
            image: '/images/samarxis-gachra-2.webp',
            imageAlt: 'Grave digging',
            paragraphs: [
              'We dig the grave to the required size - single, double or family. The soil is dug, removed and levelled properly and, when needed, we build a solid structure (a concrete cover or walls).',
              'On the day of the funeral everything is ready on time - with respect for traditional and religious customs.',
            ],
          },
        ],
      },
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
      {
        type: 'legacy', title: 'Подробности услуги', items: [
          {
            title: 'Что входит в копание могилы',
            image: '/images/samarxis-gachra-2.webp',
            imageAlt: 'Копание могилы',
            paragraphs: [
              'Копаем могилу нужного размера - одиночную, двойную или семейную. Правильно выкапываем, вывозим и выравниваем грунт, а при необходимости устраиваем прочную конструкцию (бетонное перекрытие или стенки).',
              'В день похорон всё будет готово вовремя - с соблюдением традиционных и религиозных обычаев.',
            ],
          },
        ],
      },
    ],
  },
};
