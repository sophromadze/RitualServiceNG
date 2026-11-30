import { LocalizedPage } from '../types';

/**
 * /services/transportation (RESTRUCTURE.md §3.4). Also takes over the old
 * /services/hearse page (301) - its keywords and text are kept here.
 */
export const TRANSPORTATION: LocalizedPage = {
  ka: {
    seo: {
      title: 'გადასვენება კატაფალკით ან კადილაკით - თბილისი და რეგიონები | რიტუალ სერვისი',
      description: 'გარდაცვლილის გადასვენება კატაფალკით ან კადილაკით თბილისსა და საქართველოს ნებისმიერ რეგიონში. 24/7.',
      keywords: 'გადასვენება, კატაფალკა, კატაფალკის მომსახურება, კადილაკი, გადასვენება კადილაკით, მიცვალებულის გადასვენება, რაიონში გადასვენება, საზღვარგარეთ გადასვენება, gadasveneba, katafalka, katafalkis momsaxureba',
    },
    hero: {
      h1: 'გადასვენების მომსახურება - კატაფალკით ან კადილაკით',
      image: '/images/katafalka.webp',
      imageAlt: 'გადასვენება კატაფალკით ან კადილაკით',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ გარდაცვლილის გადასვენებას სპეციალიზებული სატრანსპორტო საშუალებით - კატაფალკით ან კადილაკით.' },
      { type: 'p', text: 'მომსახურება ხელმისაწვდომია თბილისში და საქართველოს ნებისმიერ რეგიონში. ჩვენი გუნდი უზრუნველყოფს დროულ, ორგანიზებულ და ღირსეულ გადასვენებას თქვენთვის სასურველი მიმართულებით.' },
      {
        type: 'list', items: [
          'გადასვენება კატაფალკით',
          'გადასვენება კადილაკით',
          'მომსახურება თბილისის მასშტაბით',
          'გადასვენება საქართველოს ნებისმიერ რეგიონსა და ლოკაციაზე',
          'გადასვენება საზღვარგარეთ',
        ],
      },
      { type: 'p', text: 'ჩვენი პრიორიტეტია პასუხისმგებლიანი და დროული მომსახურება, რომ ოჯახს ამ რთულ დღეებში დამატებით არაფერზე მოუწიოს ზრუნვა.' },
      { type: 'highlight', text: 'კატაფალკით ან კადილაკით გადასვენება - თბილისსა და საქართველოს ნებისმიერ წერტილში.' },
      {
        type: 'legacy', title: 'დეტალურად მომსახურების შესახებ', items: [
          {
            title: 'კატაფალკის მომსახურება',
            image: '/images/transport.webp',
            imageAlt: 'კატაფალკის მომსახურება',
            paragraphs: [
              'კატაფალკის მომსახურება უზრუნველყოფს მიცვალებულის ღირსეულ და უსაფრთხო გადასვენებას დაკრძალვამდე. გადასვენება ხდება სპეციალურად აღჭურვილი ავტომობილით, სიფრთხილითა და პატივისცემით თითოეული შემთხვევის მიმართ.',
            ],
          },
          {
            title: 'რაიონში და საზღვარგარეთ გადასვენება',
            image: '/images/gadasveneba.webp',
            imageAlt: 'რაიონში და საზღვარგარეთ გადასვენება',
            paragraphs: [
              'გარდაცვლილს გადავასვენებთ თბილისიდან რეგიონებში, რეგიონებიდან თბილისში, ასევე სხვა ქვეყანაში. ვზრუნავთ ჰიგიენურ და უსაფრთხო პირობებზე, გამოძახება კი შესაძლებელია 24/7.',
              'ოჯახის ტკივილი გვესმის, ამიტომ გადასვენების პროცესს სრული პასუხისმგებლობით ვუდგებით.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    seo: {
      title: 'Transportation by Hearse or Cadillac - Tbilisi and Regions | Ritual Service',
      description: 'Transportation of the deceased by hearse or Cadillac in Tbilisi and to any region of Georgia. 24/7.',
      keywords: 'transportation of the deceased, hearse, hearse service, Cadillac hearse, funeral transport, regional transportation, international repatriation of the deceased, Tbilisi',
    },
    hero: {
      h1: 'Transportation of the Deceased - by Hearse or Cadillac',
      image: '/images/katafalka.webp',
      imageAlt: 'Transportation by hearse or Cadillac',
    },
    blocks: [
      { type: 'p', text: 'We transport the deceased in a specialised vehicle - a hearse or a Cadillac.' },
      { type: 'p', text: 'The service is available in Tbilisi and in every region of Georgia. Our team ensures timely, well-organised and dignified transportation to the destination of your choice.' },
      {
        type: 'list', items: [
          'Transportation by hearse',
          'Transportation by Cadillac',
          'Service throughout Tbilisi',
          'Transportation to any region and location in Georgia',
          'Transportation abroad',
        ],
      },
      { type: 'p', text: 'Our priority is a responsible and timely service, so that the family has nothing else to worry about in these difficult days.' },
      { type: 'highlight', text: 'Transportation by hearse or Cadillac - in Tbilisi and anywhere in Georgia.' },
      {
        type: 'legacy', title: 'More about the service', items: [
          {
            title: 'Hearse service',
            image: '/images/transport.webp',
            imageAlt: 'Hearse service',
            paragraphs: [
              'Our hearse service ensures dignified and safe transportation of the deceased before the funeral, in a specially equipped vehicle and with care and respect in every case.',
            ],
          },
          {
            title: 'Regional and international transportation',
            image: '/images/gadasveneba.webp',
            imageAlt: 'Regional and international transportation',
            paragraphs: [
              'We transport the deceased from Tbilisi to the regions, from the regions to Tbilisi and to other countries, in hygienic and safe conditions; you can call us 24/7.',
              'We understand the family\'s grief and approach every transfer with full responsibility.',
            ],
          },
        ],
      },
    ],
  },
  ru: {
    seo: {
      title: 'Перевозка на катафалке или кадиллаке - Тбилиси и регионы | Ритуал Сервис',
      description: 'Перевозка усопшего на катафалке или кадиллаке по Тбилиси и в любой регион Грузии. 24/7.',
      keywords: 'перевозка покойного, перевозка усопшего, катафалк, услуги катафалка, кадиллак, перевозка по региону, международная перевозка, перевозка за границу, Тбилиси',
    },
    hero: {
      h1: 'Перевозка усопшего - на катафалке или кадиллаке',
      image: '/images/katafalka.webp',
      imageAlt: 'Перевозка на катафалке или кадиллаке',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем перевозку усопшего специализированным транспортом - катафалком или кадиллаком.' },
      { type: 'p', text: 'Услуга доступна в Тбилиси и в любом регионе Грузии. Наша команда обеспечивает своевременную, организованную и достойную перевозку в нужном вам направлении.' },
      {
        type: 'list', items: [
          'Перевозка на катафалке',
          'Перевозка на кадиллаке',
          'Обслуживание по всему Тбилиси',
          'Перевозка в любой регион и населенный пункт Грузии',
          'Перевозка за границу',
        ],
      },
      { type: 'p', text: 'Наш приоритет - ответственное и своевременное обслуживание, чтобы семье в эти тяжелые дни не пришлось ни о чем беспокоиться.' },
      { type: 'highlight', text: 'Перевозка на катафалке или кадиллаке - по Тбилиси и в любую точку Грузии.' },
      {
        type: 'legacy', title: 'Подробнее об услуге', items: [
          {
            title: 'Услуги катафалка',
            image: '/images/transport.webp',
            imageAlt: 'Услуги катафалка',
            paragraphs: [
              'Услуги катафалка обеспечивают достойную и безопасную перевозку усопшего перед похоронами - в специально оборудованном автомобиле, с осторожностью и уважением в каждом случае.',
            ],
          },
          {
            title: 'Перевозка по регионам и за границу',
            image: '/images/gadasveneba.webp',
            imageAlt: 'Перевозка по регионам и за границу',
            paragraphs: [
              'Мы перевозим усопшего из Тбилиси в регионы, из регионов в Тбилиси, а также в другие страны, соблюдая гигиенические условия и безопасность; вызов возможен 24/7.',
              'Мы понимаем боль семьи и подходим к перевозке с полной ответственностью.',
            ],
          },
        ],
      },
    ],
  },
};
