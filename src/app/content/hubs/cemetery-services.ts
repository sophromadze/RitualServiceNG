import { LocalizedHub } from '../types';

/** /cemetery-services - new hub (RESTRUCTURE.md §4.0). The pages keep their /services/ URLs. */
export const CEMETERY_HUB: LocalizedHub = {
  ka: {
    seo: {
      title: 'სასაფლაოს მომსახურება - საფლავის მოპირკეთება, ქვები, წარწერები | რიტუალ სერვისი',
      // Restore with QR service: description: 'საფლავის მოპირკეთება, ამოჭრა, საფლავის ქვები და მონტაჟი, წარწერები, ქანდაკებები, QR კოდები და აქსესუარები.', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: description: 'საფლავის მოპირკეთება, ამოჭრა, საფლავის ქვები და მონტაჟი, წარწერები, ქანდაკებები და აქსესუარები.',
      description: 'საფლავის მოპირკეთება, ამოჭრა, საფლავის ქვები და მონტაჟი, წარწერები და აქსესუარები.',
      // Restore with QR service: keywords: 'სასაფლაოს მომსახურება, საფლავის მოპირკეთება, სასაფლაოს მოპირკეთება, საფლავის ამოჭრა, სამარხის გაჭრა, საფლავის ქვები, ქვაზე ხატვა, წარწერები, ლითონის ასოები, ქანდაკებები, QR კოდი საფლავზე, სასაფლაოს აქსესუარები, mopirketeba, saflavis qvebi, qvaze xatva', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: keywords: 'სასაფლაოს მომსახურება, საფლავის მოპირკეთება, სასაფლაოს მოპირკეთება, საფლავის ამოჭრა, სამარხის გაჭრა, საფლავის ქვები, ქვაზე ხატვა, წარწერები, ლითონის ასოები, ქანდაკებები, სასაფლაოს აქსესუარები, mopirketeba, saflavis qvebi, qvaze xatva',
      keywords: 'სასაფლაოს მომსახურება, საფლავის მოპირკეთება, სასაფლაოს მოპირკეთება, საფლავის ამოჭრა, სამარხის გაჭრა, საფლავის ქვები, ქვაზე ხატვა, წარწერები, ლითონის ასოები, სასაფლაოს აქსესუარები, mopirketeba, saflavis qvebi, qvaze xatva',
    },
    hero: { h1: 'სასაფლაოს მომსახურება - საფლავის მოპირკეთება და კეთილმოწყობა', image: '/images/sasaflao.webp' },
    intro: [
      'გთავაზობთ სასაფლაოს კეთილმოწყობისა და საფლავის მოპირკეთების სრულ მომსახურებას. ვასრულებთ სხვადასხვა სირთულის სამუშაოს - თქვენი სურვილის, ინდივიდუალური დიზაინისა და შერჩეული მასალის გათვალისწინებით.',
      'თითოეულ სამუშაოს ვასრულებთ ხარისხიანად, ყურადღებითა და დეტალებისადმი პასუხისმგებლობით. ჩვენი მომსახურება აერთიანებს გამოცდილებას, ხარისხიან მასალებსა და შესრულების მაღალ სტანდარტს.',
    ],
    entries: [
      // own photo: the page image (sasaflao.webp) is already this hub's header photo
      { pageId: 'cemetery-decoration', image: '/images/saflavis-mopirketeba1.jpeg' },
      { pageId: 'grave-preparation' },
      { pageId: 'grave-stones' },
      { pageId: 'metal-letters' },
      // { pageId: 'sculptures' }, // TEMP-HIDDEN: sculptures
      // { pageId: 'qr-codes' }, // TEMP-HIDDEN: qr-codes
      { pageId: 'cemetery-accessories' },
      { pageId: 'cemetery-cross' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'services', text: 'სარიტუალო მომსახურება' },
    ],
  },
  en: {
    seo: {
      title: 'Cemetery Services - Grave Cladding, Gravestones, Inscriptions | Ritual Service',
      // Restore with QR service: description: 'Grave cladding, grave digging, gravestones and installation, inscriptions, sculptures, QR codes and cemetery accessories.', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: description: 'Grave cladding, grave digging, gravestones and installation, inscriptions, sculptures and cemetery accessories.',
      description: 'Grave cladding, grave digging, gravestones and installation, inscriptions and cemetery accessories.',
      // Restore with QR service: keywords: 'cemetery services, grave cladding, grave decoration, grave digging, gravestones, headstone installation, stone painting, grave inscriptions, metal letters, sculptures, QR code for gravestone, cemetery accessories, Tbilisi', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: keywords: 'cemetery services, grave cladding, grave decoration, grave digging, gravestones, headstone installation, stone painting, grave inscriptions, metal letters, sculptures, cemetery accessories, Tbilisi',
      keywords: 'cemetery services, grave cladding, grave decoration, grave digging, gravestones, headstone installation, stone painting, grave inscriptions, metal letters, cemetery accessories, Tbilisi',
    },
    hero: { h1: 'Cemetery Services - Grave Cladding and Landscaping', image: '/images/sasaflao.webp' },
    intro: [
      'We offer a complete service for landscaping graves and grave cladding. We carry out work of any complexity - according to your wishes, an individual design and the material you choose.',
      'Every job is done with quality, care and responsibility for the details. Our service combines experience, quality materials and a high standard of workmanship.',
    ],
    entries: [
      // own photo: the page image (sasaflao.webp) is already this hub's header photo
      { pageId: 'cemetery-decoration', image: '/images/saflavis-mopirketeba1.jpeg' },
      { pageId: 'grave-preparation' },
      { pageId: 'grave-stones' },
      { pageId: 'metal-letters' },
      // { pageId: 'sculptures' }, // TEMP-HIDDEN: sculptures
      // { pageId: 'qr-codes' }, // TEMP-HIDDEN: qr-codes
      { pageId: 'cemetery-accessories' },
      { pageId: 'cemetery-cross' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'services', text: 'Funeral services' },
    ],
  },
  ru: {
    seo: {
      title: 'Услуги на кладбище - облицовка могил, надгробия, надписи | Ритуал Сервис',
      // Restore with QR service: description: 'Облицовка могил, копание могилы, надгробные камни и установка, надписи, скульптуры, QR-коды и кладбищенские аксессуары.', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: description: 'Облицовка могил, копание могилы, надгробные камни и установка, надписи, скульптуры и кладбищенские аксессуары.',
      description: 'Облицовка могил, копание могилы, надгробные камни и установка, надписи и кладбищенские аксессуары.',
      // Restore with QR service: keywords: 'услуги на кладбище, облицовка могил, благоустройство могил, копание могилы, надгробные камни, установка памятника, роспись на камне, надписи на надгробии, металлические буквы, скульптуры, QR-код на памятник, кладбищенские аксессуары, Тбилиси', // TEMP-HIDDEN: sculptures, TEMP-HIDDEN: qr-codes
      // TEMP-HIDDEN: sculptures - restore: keywords: 'услуги на кладбище, облицовка могил, благоустройство могил, копание могилы, надгробные камни, установка памятника, роспись на камне, надписи на надгробии, металлические буквы, скульптуры, кладбищенские аксессуары, Тбилиси',
      keywords: 'услуги на кладбище, облицовка могил, благоустройство могил, копание могилы, надгробные камни, установка памятника, роспись на камне, надписи на надгробии, металлические буквы, кладбищенские аксессуары, Тбилиси',
    },
    hero: { h1: 'Услуги на кладбище - облицовка и благоустройство могил', image: '/images/sasaflao.webp' },
    intro: [
      'Мы предлагаем полный комплекс услуг по благоустройству кладбища и облицовке могил. Выполняем работы любой сложности - с учетом ваших пожеланий, индивидуального дизайна и выбранного материала.',
      'Каждую работу мы выполняем качественно, внимательно и ответственно к деталям. Наша работа объединяет опыт, качественные материалы и высокий стандарт исполнения.',
    ],
    entries: [
      // own photo: the page image (sasaflao.webp) is already this hub's header photo
      { pageId: 'cemetery-decoration', image: '/images/saflavis-mopirketeba1.jpeg' },
      { pageId: 'grave-preparation' },
      { pageId: 'grave-stones' },
      { pageId: 'metal-letters' },
      // { pageId: 'sculptures' }, // TEMP-HIDDEN: sculptures
      // { pageId: 'qr-codes' }, // TEMP-HIDDEN: qr-codes
      { pageId: 'cemetery-accessories' },
      { pageId: 'cemetery-cross' },
      { pageId: 'lifting-machine', variant: 'small' },
    ],
    after: [
      { type: 'link', pageId: 'services', text: 'Ритуальные услуги' },
    ],
  },
};
