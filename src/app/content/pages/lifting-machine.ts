import { LocalizedPage } from '../types';

/**
 * /services/lifting-machine - content unchanged (RESTRUCTURE.md §3.7), moved
 * from the translations; only the spelling "ჩასასვენებელი" is fixed
 * everywhere. The old misspelling stays as a Latin keyword (people search it).
 */
export const LIFTING_MACHINE: LocalizedPage = {
  ka: {
    seo: {
      title: 'ჩასასვენებელი ლიფტი - რიტუალ სერვისი',
      description: 'დამკრძალავი ბიურო რიტუალ სერვისი გთავაზობთ ჩასასვენებელ ლიფტს ჩვენ გთავაზობთ მიცვალებულის ჩასასვენებელი ლიფტის მომსახურებას, რომელიც უზრუნველყოფს კუბოს უსაფრთხო, მოწესრიგებულ და ღირსეულ დაშვებას სამარხში.',
      keywords: 'ჩასასვენებელი ლიფტი, chasasvenebeli lifti, chasasvenebli lifti, lifting machine',
    },
    hero: {
      h1: 'ჩასასვენებელი ლიფტი',
      image: '/images/chasasvenebeli-lifti.webp',
      imageAlt: 'ჩასასვენებელი ლიფტი',
    },
    blocks: [
      { type: 'p', text: 'დამკრძალავი ბიურო რიტუალ სერვისი გთავაზობთ ჩასასვენებელ ლიფტს ჩვენ გთავაზობთ მიცვალებულის ჩასასვენებელი ლიფტის მომსახურებას, რომელიც უზრუნველყოფს კუბოს უსაფრთხო, მოწესრიგებულ და ღირსეულ დაშვებას სამარხში.' },
      { type: 'h2', text: 'ჩასასვენებელი ლიფტი' },
      {
        type: 'cards', items: [
          { text: 'უსაფრთხო და ღირსეული დაშვება' },
          { text: 'პროფესიონალური მომსახურება' },
          { text: 'მოწესრიგებული პროცესი' },
          { text: '24/7 ხელმისაწვდომობა' },
        ],
      },
      { type: 'contact', text: 'ჩასასვენებელი ლიფტი არა მხოლოდ ამსუბუქებს პროცესს, არამედ ქმნის მოწესრიგებულ, სოლიდურ გარემოს დაკრძალვის ცერემონიალზე. დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Lifting Machine - Ritual Service',
      description: 'Funeral Bureau Ritual Service offers a lifting machine service. We offer the deceased lifting machine service, which ensures safe, orderly and dignified lowering of the coffin into the grave.',
      keywords: 'lifting machine, coffin lowering device, chasasvenebeli lifti, chasasvenebli lifti',
    },
    hero: {
      h1: 'Lifting Machine',
      image: '/images/chasasvenebeli-lifti.webp',
      imageAlt: 'Lifting machine',
    },
    blocks: [
      { type: 'p', text: 'Funeral Bureau Ritual Service offers a lifting machine service. We offer the deceased lifting machine service, which ensures safe, orderly and dignified lowering of the coffin into the grave.' },
      { type: 'h2', text: 'Lifting Machine' },
      {
        type: 'cards', items: [
          { text: 'Safe and dignified lowering' },
          { text: 'Professional service' },
          { text: 'Orderly process' },
          { text: '24/7 availability' },
        ],
      },
      { type: 'contact', text: 'The lifting machine not only facilitates the process, but also creates an orderly, dignified environment at the funeral ceremony. Contact us at' },
    ],
  },
  ru: {
    seo: {
      title: 'Подъемная машина - Ритуал Сервис',
      description: 'Похоронное бюро Ритуал Сервис предлагает услуги подъемной машины. Мы предлагаем услуги подъемной машины для умершего, которая обеспечивает безопасное, упорядоченное и достойное опускание гроба в могилу.',
      keywords: 'подъемная машина, опускание гроба, устройство для опускания гроба, chasasvenebeli lifti, chasasvenebli lifti',
    },
    hero: {
      h1: 'Подъемная машина',
      image: '/images/chasasvenebeli-lifti.webp',
      imageAlt: 'Подъемная машина',
    },
    blocks: [
      { type: 'p', text: 'Похоронное бюро Ритуал Сервис предлагает услуги подъемной машины. Мы предлагаем услуги подъемной машины для умершего, которая обеспечивает безопасное, упорядоченное и достойное опускание гроба в могилу.' },
      { type: 'h2', text: 'Подъемная машина' },
      {
        type: 'cards', items: [
          { text: 'Безопасное и достойное опускание' },
          { text: 'Профессиональное обслуживание' },
          { text: 'Упорядоченный процесс' },
          { text: '24/7 доступность' },
        ],
      },
      { type: 'contact', text: 'Подъемная машина не только облегчает процесс, но и создает упорядоченную, достойную обстановку на похоронной церемонии. Свяжитесь с нами по номеру' },
    ],
  },
};
