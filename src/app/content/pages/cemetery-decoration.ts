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
      { type: 'h2', text: 'რას მოიცავს ჩვენი მომსახურება?' },
      {
        type: 'cards', items: [
          { title: 'მოპირკეთება მაღალი ხარისხის მასალებით', text: 'თითოეული მასალა გამოირჩევა სიმტკიცით, გამძლეობით და უნიკალური იერით, რაც საშუალებას გაძლევთ აირჩიოთ ის, რაც თქვენს მოთხოვნებსა და ბიუჯეტს საუკეთესოდ შეესაბამება.' },
          { title: 'სრულად ინდივიდუალური მიდგომა', text: 'ჩვენი სპეციალისტები დაგეხმარებიან დიზაინის არჩევაში და მოგიწოდებენ საუკეთესო გადაწყვეტილებებს, რომლებიც შეესაბამება როგორც ტრადიციულ, ისე თანამედროვე სტილს.' },
          { title: 'სამუშაოს სრული სპექტრი', text: 'საფლავის მოასფალტება, ბორდიურების დაყენება, საფლავის საფარის მოწყობა, ქვის დამუშავება და პროფესიონალური მოპირკეთება.' },
          { title: 'გრძელვადიანი შედეგი', text: 'ჩვენ მიერ გამოყენებული მასალები და ტექნოლოგიები უზრუნველყოფს, რომ საფლავმა წლების განმავლობაში არ დაკარგოს იერსახე და ფუნქციურობა და გაუძლოს ამინდსა და სხვა ზემოქმედებას.' },
        ],
      },
      { type: 'h2', text: 'რატომ უნდა აგვირჩიოთ ჩვენ?' },
      {
        type: 'list', items: [
          'მაღალი პროფესიონალიზმი და გამოცდილება',
          'ხელმისაწვდომი ფასები და გამჭვირვალე ფასდაკლების სისტემა',
          'სრული პასუხისმგებლობა და სანდოობა',
          'მომსახურება მთელ საქართველოში',
          'დროული შესრულება და ხარისხზე კონტროლი',
        ],
      },
      { type: 'contact', text: 'ჩვენი გუნდი მზად არის უპასუხოს ყველა თქვენს კითხვას და დაგეხმაროთ საფლავის მოპირკეთების ნებისმიერ ეტაპზე. დაგვიკავშირდით ნომერზე' },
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
      { type: 'h2', text: 'What does our service include?' },
      {
        type: 'cards', items: [
          { title: 'Cladding with high-quality materials', text: 'Each material is distinguished by its strength, durability and unique appearance, which allows you to choose what best suits your requirements and budget.' },
          { title: 'Fully individual approach', text: 'Our specialists will help you choose the design and offer the best solutions that suit both traditional and modern styles.' },
          { title: 'Full spectrum of work', text: 'Grave asphalting, border installation, grave covering arrangement, stone processing and professional cladding.' },
          { title: 'Long-term result', text: 'The materials and technologies we use ensure that the grave keeps its appearance and functionality for years, resisting weather and other influences.' },
        ],
      },
      { type: 'h2', text: 'Why should you choose us?' },
      {
        type: 'list', items: [
          'High professionalism and experience',
          'Affordable prices and transparent discount system',
          'Full responsibility and reliability',
          'Service throughout Georgia',
          'Timely completion and quality control',
        ],
      },
      { type: 'contact', text: 'Our team is ready to answer all your questions and help you at any stage of grave cladding. Contact us at' },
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
      { type: 'h2', text: 'Что включает наша услуга?' },
      {
        type: 'cards', items: [
          { title: 'Облицовка высококачественными материалами', text: 'Каждый материал отличается прочностью, долговечностью и уникальным внешним видом, что позволяет выбрать то, что лучше всего подходит вашим требованиям и бюджету.' },
          { title: 'Полностью индивидуальный подход', text: 'Наши специалисты помогут вам выбрать дизайн и предложат лучшие решения, которые подходят как традиционному, так и современному стилю.' },
          { title: 'Полный спектр работ', text: 'Асфальтирование могилы, установка бордюров, обустройство покрытия могилы, обработка камня и профессиональная облицовка.' },
          { title: 'Долгосрочный результат', text: 'Используемые нами материалы и технологии обеспечивают, чтобы могила на протяжении многих лет не теряла внешний вид и функциональность, противостоя погоде и другим воздействиям.' },
        ],
      },
      { type: 'h2', text: 'Почему стоит выбрать нас?' },
      {
        type: 'list', items: [
          'Высокий профессионализм и опыт',
          'Доступные цены и прозрачная система скидок',
          'Полная ответственность и надежность',
          'Обслуживание по всей Грузии',
          'Своевременное выполнение и контроль качества',
        ],
      },
      { type: 'contact', text: 'Наша команда готова ответить на все ваши вопросы и помочь на любом этапе облицовки могилы. Свяжитесь с нами по номеру' },
    ],
  },
};
