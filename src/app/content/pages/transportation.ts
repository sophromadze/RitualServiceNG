import { LocalizedPage } from '../types';

/**
 * /services/transportation (RESTRUCTURE.md §3.4) + the old transportation
 * page's text (Revision 2). Parent of /services/hearse (own page again): links
 * to it and does not target the hearse keywords.
 */
export const TRANSPORTATION: LocalizedPage = {
  ka: {
    seo: {
      title: 'გადასვენება - თბილისი, რეგიონები და საზღვარგარეთ | რიტუალ სერვისი',
      description: 'გარდაცვლილის გადასვენება თბილისში {MIN_PRICE:transportation/transfer} ₾-დან, საქართველოს ნებისმიერ რეგიონსა და საზღვარგარეთ - სპეციალიზებული ავტომობილით. 24/7.',
      keywords: 'გადასვენება, მიცვალებულის გადასვენება, გარდაცვლილის გადასვენება, გადასვენება კადილაკით, რაიონში გადასვენება, საზღვარგარეთ გადასვენება, gadasveneba, transportation service',
    },
    hero: {
      h1: 'გადასვენების მომსახურება - კატაფალკით ან კადილაკით',
      image: '/images/gadasveneba.webp',
      imageAlt: 'გადასვენება',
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
      { type: 'h2', text: 'გადასვენება საქართველოს მასშტაბით' },
      { type: 'p', text: 'გთავაზობთ მიცვალებულის გადასვენებას საქართველოს მასშტაბით - თბილისიდან რეგიონებში, რეგიონებიდან თბილისში, ან სხვა საჭირო მისამართებზე.' },
      {
        type: 'list', items: [
          'სპეციალურად აღჭურვილი ავტომობილი',
          'ჰიგიენური და უსაფრთხო პირობები',
          '24/7 გამოძახება',
          'სანდო და პატივისცემით შესრულებული მომსახურება',
        ],
      },
      { type: 'p', text: 'თქვენი ოჯახის ტკივილი გვესმის - გადასვენების პროცესს სრული პასუხისმგებლობით ვუდგებით.' },
      { type: 'prices' },
      {
        type: 'pages', items: [
          { pageId: 'hearse', text: 'მიცვალებულის ღირსეული და უსაფრთხო გადაყვანა დაკრძალვამდე - კატაფალკით ან კადილაკით.' },
        ],
      },
      { type: 'contact', text: 'დაგვიკავშირდით ნებისმიერ დროს - ჩვენ მზად ვართ დაგეხმაროთ.' },
    ],
  },
  en: {
    seo: {
      title: 'Transportation of the Deceased - Tbilisi, Regions and Abroad | Ritual Service',
      description: 'Transportation of the deceased in Tbilisi from {MIN_PRICE:transportation/transfer} GEL, to any region of Georgia and abroad in a specialised vehicle. 24/7.',
      keywords: 'transportation of the deceased, funeral transport, transportation by Cadillac, regional transportation, international repatriation of the deceased, Tbilisi',
    },
    hero: {
      h1: 'Transportation of the Deceased - by Hearse or Cadillac',
      image: '/images/gadasveneba.webp',
      imageAlt: 'Transportation of the deceased',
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
      { type: 'h2', text: 'Transportation throughout Georgia' },
      { type: 'p', text: 'We offer transportation of the deceased throughout Georgia - from Tbilisi to the regions, from the regions to Tbilisi, or to any other address required.' },
      {
        type: 'list', items: [
          'Specially equipped vehicle',
          'Hygienic and safe conditions',
          '24/7 call service',
          'Reliable and respectfully performed service',
        ],
      },
      { type: 'p', text: 'We understand your family\'s pain - we approach the transportation process with full responsibility.' },
      { type: 'prices' },
      {
        type: 'pages', items: [
          { pageId: 'hearse', text: 'Dignified and safe transportation of the deceased before the funeral - by hearse or Cadillac.' },
        ],
      },
      { type: 'contact', text: 'Contact us anytime - we are ready to help you.' },
    ],
  },
  ru: {
    seo: {
      title: 'Перевозка усопшего - Тбилиси, регионы и за границу | Ритуал Сервис',
      description: 'Перевозка усопшего по Тбилиси от {MIN_PRICE:transportation/transfer} лари, в любой регион Грузии и за границу специализированным транспортом. 24/7.',
      keywords: 'перевозка покойного, перевозка усопшего, перевозка на кадиллаке, перевозка по региону, международная перевозка, перевозка за границу, Тбилиси',
    },
    hero: {
      h1: 'Перевозка усопшего - на катафалке или кадиллаке',
      image: '/images/gadasveneba.webp',
      imageAlt: 'Перевозка усопшего',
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
      { type: 'h2', text: 'Перевозка по всей Грузии' },
      { type: 'p', text: 'Мы предлагаем перевозку усопшего по всей Грузии - из Тбилиси в регионы, из регионов в Тбилиси или по другим необходимым адресам.' },
      {
        type: 'list', items: [
          'Специально оборудованный автомобиль',
          'Гигиеничные и безопасные условия',
          'Вызов 24/7',
          'Надежное и уважительно выполненное обслуживание',
        ],
      },
      { type: 'p', text: 'Мы понимаем боль вашей семьи - мы подходим к процессу перевозки с полной ответственностью.' },
      { type: 'prices' },
      {
        type: 'pages', items: [
          { pageId: 'hearse', text: 'Достойная и безопасная перевозка усопшего перед похоронами - на катафалке или кадиллаке.' },
        ],
      },
      { type: 'contact', text: 'Свяжитесь с нами в любое время - мы готовы помочь вам.' },
    ],
  },
};
