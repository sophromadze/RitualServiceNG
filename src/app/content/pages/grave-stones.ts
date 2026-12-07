import { LocalizedPage } from '../types';

/** /services/grave-stones - "საფლავის ქვები და მონტაჟი" (C3). Stone painting is linked to the combined inscriptions page. */
export const GRAVE_STONES: LocalizedPage = {
  ka: {
    seo: {
      title: 'საფლავის ქვები და მონტაჟი | რიტუალ სერვისი',
      description: 'უკრაინული, ინდური და ჩინური გრანიტის და მარმარილოს საფლავის ქვები პროფესიონალური მონტაჟით.',
      keywords: 'საფლავის ქვები, საფლავის ქვა, საფლავის ქვის მონტაჟი, ქვაზე ხატვა, საფლავის ქვაზე ხატვა, გრანიტი, მარმარილო, უკრაინული გრანიტი, ინდური გრანიტი, ჩინური გრანიტი, კურსების გრანიტი, ბაზალტი, გაბრო, ლაბრადორი, saflavis qvebi, qvaze xatva',
    },
    hero: {
      h1: 'საფლავის ქვები და მონტაჟი',
      image: '/images/saflavis-qva1-cutout.png',
      // phones: the black cutout is nearly invisible on the dark header -> stone on white
      mobileImage: '/images/saflavis-qva1.jpeg',
      mobileImageFit: 'contain',
      mobileImageFill: '#fff',
      imageAlt: 'საფლავის ქვები',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ სხვადასხვა წარმოშობის, მაღალი ხარისხის საფლავის ქვებს მონტაჟის სრული მომსახურებით:' },
      {
        type: 'list', items: [
          'უკრაინული გრანიტი',
          'ინდური გრანიტი',
          'ჩინური გრანიტი',
          { title: 'მარმარილო', text: 'ელეგანტური, სუფთა და კლასიკური მასალა, რომელიც გამორჩეულია სილამაზით და გამძლეობით.' },
          { title: 'კურსების გრანიტი', text: 'მტკიცე და ხანგრძლივი ქვა, რომელიც ნებისმიერ ამინდს უძლებს და იერსახეს მრავალი წელი ინარჩუნებს.' },
          { title: 'ბაზალტი', text: 'მტკიცე და ხანგრძლივი ქვა, რომელიც ნებისმიერ ამინდს უძლებს და იერსახეს მრავალი წელი ინარჩუნებს.' },
          { title: 'გაბრო და ლაბრადორი', text: 'უნიკალური ტექსტურები და ფერების გამა, რომელიც განსაკუთრებულ და განსხვავებულ საფლავს შექმნის.' },
        ],
      },
      { type: 'p', text: 'დაგეხმარებით საფლავის ქვის შერჩევაში და უზრუნველვყოფთ მის პროფესიონალურ მონტაჟს. ვმუშაობთ ხარისხზე, გამძლეობასა და თითოეული მომხმარებლის სურვილზე მორგებულ მომსახურებაზე.' },
      { type: 'link', pageId: 'metal-letters', fragment: 'stone-painting', text: 'საფლავის ქვაზე ხატვა და წარწერები' },
      { type: 'p', text: 'გთავაზობთ საფლავის ქვებს როგორც დასადგამს, ასევე დასადებს - სხვადასხვა მასალის, დიზაინისა და ზომის, რათა საყვარელი ადამიანის მემორიალი ღირსეულად მოაწყოთ.' },
      { type: 'h2', text: 'რატომ გვირჩევენ ჩვენ?' },
      {
        type: 'list', items: [
          'მრავალწლიანი გამოცდილება და პროფესიონალიზმი',
          'ინდივიდუალური მიდგომა და დიზაინის კონსულტაციები',
          'ხარისხიანი მასალები და ტექნოლოგიები',
          'ყველა სამუშაო შესრულებულია მაღალი სტანდარტებით',
          'დროული და მოსახერხებელი მომსახურება მთელ საქართველოში',
        ],
      },
      { type: 'contact', text: 'ჩვენი კონსულტანტები სიამოვნებით მოგაწვდიან სრულ ინფორმაციას და დაგეხმარებიან იდეალური არჩევანის გაკეთებაში. დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Gravestones and Installation | Ritual Service',
      description: 'Ukrainian, Indian and Chinese granite and marble gravestones with professional installation.',
      keywords: 'gravestones, headstones, gravestone installation, stone painting, portrait on gravestone, granite, marble, Ukrainian granite, Indian granite, Chinese granite, Kursebi granite, basalt, gabbro, labradorite, Tbilisi',
    },
    hero: {
      h1: 'Gravestones and Installation',
      image: '/images/saflavis-qva1-cutout.png',
      mobileImage: '/images/saflavis-qva1.jpeg',
      mobileImageFit: 'contain',
      mobileImageFill: '#fff',
      imageAlt: 'Gravestones',
    },
    blocks: [
      { type: 'p', text: 'We offer high-quality gravestones of different origins together with a complete installation service:' },
      {
        type: 'list', items: [
          'Ukrainian granite',
          'Indian granite',
          'Chinese granite',
          { title: 'Marble', text: 'an elegant, clean and classic material, distinguished by beauty and durability.' },
          { title: 'Kursebi granite', text: 'a strong, long-lasting stone that withstands any weather and keeps its appearance for many years.' },
          { title: 'Basalt', text: 'a strong, long-lasting stone that withstands any weather and keeps its appearance for many years.' },
          { title: 'Gabbro and labradorite', text: 'unique textures and colours that create a special, distinctive grave.' },
        ],
      },
      { type: 'p', text: 'We will help you choose the gravestone and install it professionally. We focus on quality, durability and a service tailored to the wishes of every customer.' },
      { type: 'link', pageId: 'metal-letters', fragment: 'stone-painting', text: 'Gravestone painting and inscriptions' },
      { type: 'p', text: 'We offer gravestones both upright and flat - in different materials, designs and sizes, so that you can arrange a dignified memorial for your loved one.' },
      { type: 'h2', text: 'Why should you choose us?' },
      {
        type: 'list', items: [
          'Many years of experience and professionalism',
          'Individual approach and design consultations',
          'Quality materials and technologies',
          'All work is performed to high standards',
          'Timely and convenient service throughout Georgia',
        ],
      },
      { type: 'contact', text: 'Our consultants will be happy to provide you with complete information and help you make the ideal choice. Contact us at' },
    ],
  },
  ru: {
    seo: {
      title: 'Надгробные камни и установка | Ритуал Сервис',
      description: 'Надгробные камни из украинского, индийского и китайского гранита и мрамора с профессиональной установкой.',
      keywords: 'надгробные камни, надгробия, памятники, установка надгробия, роспись на камне, портрет на памятнике, гранит, мрамор, украинский гранит, индийский гранит, китайский гранит, курсебский гранит, базальт, габбро, лабрадор, Тбилиси',
    },
    hero: {
      h1: 'Надгробные камни и установка',
      image: '/images/saflavis-qva1-cutout.png',
      mobileImage: '/images/saflavis-qva1.jpeg',
      mobileImageFit: 'contain',
      mobileImageFill: '#fff',
      imageAlt: 'Надгробные камни',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем высококачественные надгробные камни разного происхождения с полным комплексом услуг по установке:' },
      {
        type: 'list', items: [
          'Украинский гранит',
          'Индийский гранит',
          'Китайский гранит',
          { title: 'Мрамор', text: 'элегантный, чистый и классический материал, отличающийся красотой и долговечностью.' },
          { title: 'Курсебский гранит', text: 'прочный и долговечный камень, который выдерживает любую погоду и сохраняет свой внешний вид на протяжении многих лет.' },
          { title: 'Базальт', text: 'прочный и долговечный камень, который выдерживает любую погоду и сохраняет свой внешний вид на протяжении многих лет.' },
          { title: 'Габбро и лабрадор', text: 'уникальные текстуры и цветовая гамма, которые создадут особенный и неповторимый памятник.' },
        ],
      },
      { type: 'p', text: 'Поможем выбрать надгробный камень и обеспечим его профессиональную установку. Мы делаем ставку на качество, долговечность и обслуживание с учетом пожеланий каждого клиента.' },
      { type: 'link', pageId: 'metal-letters', fragment: 'stone-painting', text: 'Роспись на надгробии и надписи' },
      { type: 'p', text: 'Мы предлагаем надгробные камни как для установки, так и для размещения - различных материалов, дизайнов и размеров, чтобы вы могли достойно обустроить мемориал для вашего близкого человека.' },
      { type: 'h2', text: 'Почему стоит выбрать нас?' },
      {
        type: 'list', items: [
          'Многолетний опыт и профессионализм',
          'Индивидуальный подход и консультации по дизайну',
          'Качественные материалы и технологии',
          'Все работы выполняются по высоким стандартам',
          'Своевременное и удобное обслуживание по всей Грузии',
        ],
      },
      { type: 'contact', text: 'Наши консультанты с удовольствием предоставят вам полную информацию и помогут сделать идеальный выбор. Свяжитесь с нами по номеру' },
    ],
  },
};
