import { LocalizedPage } from '../types';

/**
 * /services/hearse - restored in Revision 2 (was merged into transportation).
 * Old text + SEO from git 579064e; the client's new information (hearse or
 * Cadillac; Tbilisi, any region, abroad) is added as one paragraph.
 * Breadcrumb: Services › Transportation › this page.
 */
export const HEARSE: LocalizedPage = {
  ka: {
    seo: {
      title: 'კატაფალკის მომსახურება - რიტუალ სერვისი',
      description: 'კატაფალკით გადასვენება თბილისის მასშტაბით - {PRICE:hearse-tbilisi} ₾. მიცვალებულის ღირსეული და უსაფრთხო გადაყვანა დაკრძალვამდე. რიტუალ სერვისი, 24/7.',
      keywords: 'კატაფალკა, katafalka, hearse service',
    },
    hero: {
      h1: 'კატაფალკის მომსახურება',
      image: '/images/katafalka2.jpeg',
      imageAlt: 'კატაფალკის მომსახურება',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო {BRAND} გთავაზობთ კატაფალკის მომსახურებას, რომელიც უზრუნველყოფს მიცვალებულის ღირსეულ და უსაფრთხო გადაყვანას დაკრძალვამდე.' },
      { type: 'p', text: 'გადასვენება შესაძლებელია კატაფალკით ან კადილაკით - თბილისში, საქართველოს ნებისმიერ რეგიონსა და საზღვარგარეთ.' },
      { type: 'h2', text: 'სიფრთხილე და პატივისცემა თითოეული შემთხვევის მიმართ' },
      { type: 'list', items: ['სპეციალურად აღჭურვილი ავტომობილი', 'მომსახურება მთელი საქართველოს მასშტაბით'] },
      { type: 'prices' },
      { type: 'link', pageId: 'transportation', text: 'გადასვენების სრული მომსახურება - თბილისი, რეგიონები და საზღვარგარეთ' },
      { type: 'contact', text: 'ჩვენი მიზანია მაქსიმალური კომფორტი და სანდოობა თქვენი ოჯახისთვის ამ რთულ დროს. დაგვიკავშირდით 24/7' },
    ],
  },
  en: {
    seo: {
      title: 'Hearse Service - Ritual Service',
      description: 'Transportation by hearse within Tbilisi - {PRICE:hearse-tbilisi} GEL. Dignified and safe transportation of the deceased before burial. Ritual Service, 24/7.',
      keywords: 'კატაფალკა, katafalka, hearse service',
    },
    hero: {
      h1: 'Hearse Service',
      image: '/images/katafalka2.jpeg',
      imageAlt: 'Hearse Service',
    },
    blocks: [
      { type: 'p', text: 'Funeral Bureau {BRAND} offers hearse service that ensures dignified and safe transportation of the deceased before burial.' },
      { type: 'p', text: 'Transportation is available by hearse or by Cadillac - in Tbilisi, to any region of Georgia and abroad.' },
      { type: 'h2', text: 'Care and respect for each case' },
      { type: 'list', items: ['Specially equipped vehicle', 'Service throughout Georgia'] },
      { type: 'prices' },
      { type: 'link', pageId: 'transportation', text: 'Full transportation service - Tbilisi, the regions and abroad' },
      { type: 'contact', text: 'Our goal is maximum comfort and reliability for your family during this difficult time. Contact us 24/7' },
    ],
  },
  ru: {
    seo: {
      title: 'Услуги катафалка - Ритуал Сервис',
      description: 'Перевозка на катафалке по Тбилиси - {PRICE:hearse-tbilisi} лари. Достойная и безопасная перевозка усопшего перед захоронением. Ритуал Сервис, 24/7.',
      keywords: 'კატაფალკა, katafalka, hearse service',
    },
    hero: {
      h1: 'Услуги катафалка',
      image: '/images/katafalka2.jpeg',
      imageAlt: 'Услуги катафалка',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро {BRAND} предлагает услуги катафалка, которые обеспечивают достойную и безопасную перевозку усопшего перед захоронением.' },
      { type: 'p', text: 'Перевозка возможна на катафалке или на кадиллаке - по Тбилиси, в любой регион Грузии и за границу.' },
      { type: 'h2', text: 'Забота и уважение к каждому случаю' },
      { type: 'list', items: ['Специально оборудованный автомобиль', 'Обслуживание по всей Грузии'] },
      { type: 'prices' },
      { type: 'link', pageId: 'transportation', text: 'Полный спектр услуг по перевозке - Тбилиси, регионы и за границу' },
      { type: 'contact', text: 'Наша цель - максимальный комфорт и надежность для вашей семьи в это трудное время. Свяжитесь с нами 24/7' },
    ],
  },
};
