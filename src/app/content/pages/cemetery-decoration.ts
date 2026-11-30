import { LocalizedPage } from '../types';

/**
 * /services/cemetery-decoration - "საფლავის მოპირკეთება" (C1).
 * "კურსების გრანიტი" comes from the village of Kursebi: en "Kursebi granite",
 * ru "курсебский гранит" - never "Kursk".
 */
export const CEMETERY_DECORATION: LocalizedPage = {
  ka: {
    seo: {
      title: 'საფლავის მოპირკეთება ბუნებრივი ქვით - თბილისი | რიტუალ სერვისი',
      description: 'საფლავის მოპირკეთება ბაზალტით, გრანიტით, გაბროთი, მარმარილოთი და ლაბრადორიტით თბილისის ნებისმიერ სასაფლაოზე.',
      keywords: 'საფლავის მოპირკეთება, სასაფლაოს მოპირკეთება, მოპირკეთება, ბაზალტი, კურსების გრანიტი, გაბრო, მარმარილო, ლაბრადორიტი, ლაბრადორი, saflavis mopirketeba, sasaflaos mopirketeba, mopirketeba',
    },
    hero: {
      h1: 'საფლავის მოპირკეთება თბილისის ნებისმიერ სასაფლაოზე',
      image: '/images/sasaflao.webp',
      imageAlt: 'საფლავის მოპირკეთება ბუნებრივი ქვით',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საფლავის სრულ და ხარისხიან მოპირკეთებას სხვადასხვა სახის ბუნებრივი ქვით:' },
      { type: 'list', items: ['ბაზალტი', 'კურსების გრანიტი', 'გაბრო', 'მარმარილო', 'ლაბრადორიტი (ლაბრადორი)'] },
      { type: 'p', text: 'ჩვენი პროფესიონალი ხელოსნები სამუშაოს ასრულებენ თბილისის ნებისმიერ სასაფლაოზე. ვმუშაობთ ხარისხიანად, პასუხისმგებლობით და თქვენი სურვილის გათვალისწინებით - ინდივიდუალური მიდგომით და სასურველი დიზაინის შერჩევით.' },
      {
        type: 'legacy', title: 'დეტალურად მომსახურების შესახებ', items: [
          {
            title: 'სამუშაოს სრული სპექტრი',
            paragraphs: [
              'ვასრულებთ საფლავის მოასფალტებას, ბორდიურების დაყენებას, საფლავის საფარის მოწყობას, ქვის დამუშავებასა და პროფესიონალურ მოპირკეთებას.',
              'ჩვენი სპეციალისტები დაგეხმარებიან დიზაინის არჩევაში - როგორც ტრადიციულ, ისე თანამედროვე სტილში. გამოყენებული მასალები და ტექნოლოგიები უზრუნველყოფს, რომ საფლავმა წლების განმავლობაში შეინარჩუნოს იერსახე და ამინდის ზემოქმედებას გაუძლოს.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    seo: {
      title: 'Grave Cladding with Natural Stone - Tbilisi | Ritual Service',
      description: 'Grave cladding with basalt, granite, gabbro, marble and labradorite at any cemetery in Tbilisi.',
      keywords: 'grave cladding, grave decoration, cemetery decoration, basalt, Kursebi granite, gabbro, marble, labradorite, grave finishing Tbilisi',
    },
    hero: {
      h1: 'Grave Cladding at Any Cemetery in Tbilisi',
      image: '/images/sasaflao.webp',
      imageAlt: 'Grave cladding with natural stone',
    },
    blocks: [
      { type: 'p', text: 'We offer complete, high-quality grave cladding with various kinds of natural stone:' },
      { type: 'list', items: ['Basalt', 'Kursebi granite', 'Gabbro', 'Marble', 'Labradorite'] },
      { type: 'p', text: 'Our professional craftsmen work at any cemetery in Tbilisi. We work carefully and responsibly and follow your wishes - with an individual approach and the design of your choice.' },
      {
        type: 'legacy', title: 'More about the service', items: [
          {
            title: 'The full range of work',
            paragraphs: [
              'We asphalt the grave area, install kerbs, lay the grave cover, process the stone and carry out professional cladding.',
              'Our specialists will help you choose a design - traditional or modern. The materials and techniques we use keep the grave looking good for years and withstand the weather.',
            ],
          },
        ],
      },
    ],
  },
  ru: {
    seo: {
      title: 'Облицовка могил натуральным камнем - Тбилиси | Ритуал Сервис',
      description: 'Облицовка могил базальтом, гранитом, габбро, мрамором и лабрадоритом на любом кладбище Тбилиси.',
      keywords: 'облицовка могил, облицовка могилы, благоустройство могил, благоустройство кладбища, базальт, курсебский гранит, габбро, мрамор, лабрадорит, Тбилиси',
    },
    hero: {
      h1: 'Облицовка могил на любом кладбище Тбилиси',
      image: '/images/sasaflao.webp',
      imageAlt: 'Облицовка могилы натуральным камнем',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем полную и качественную облицовку могил различными видами натурального камня:' },
      { type: 'list', items: ['Базальт', 'Курсебский гранит', 'Габбро', 'Мрамор', 'Лабрадорит'] },
      { type: 'p', text: 'Наши профессиональные мастера работают на любом кладбище Тбилиси. Мы работаем качественно, ответственно и с учетом ваших пожеланий - с индивидуальным подходом и выбором желаемого дизайна.' },
      {
        type: 'legacy', title: 'Подробнее об услуге', items: [
          {
            title: 'Полный спектр работ',
            paragraphs: [
              'Выполняем асфальтирование могилы, установку бордюров, обустройство покрытия могилы, обработку камня и профессиональную облицовку.',
              'Наши специалисты помогут выбрать дизайн - как традиционный, так и современный. Используемые материалы и технологии позволяют могиле годами сохранять внешний вид и противостоять погодным условиям.',
            ],
          },
        ],
      },
    ],
  },
};
