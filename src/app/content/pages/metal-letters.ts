import { LocalizedPage } from '../types';

/** /services/metal-letters - "წარწერები" (C4). */
export const METAL_LETTERS: LocalizedPage = {
  ka: {
    seo: {
      title: 'საფლავის წარწერები და საფლავის ქვაზე ხატვა | რიტუალ სერვისი',
      description: 'საფლავის ქვაზე დასამონტაჟებელი ალუმინის, ლითონისა და უჟანგავი ფოლადის წარწერები, პორტრეტები და ქვაზე ხატვა.',
      keywords: 'საფლავის წარწერები, წარწერები, ლითონის ასოები, ლითონის წარწერები, ალუმინის წარწერები, უჟანგავი ფოლადის წარწერები, ლატუნის წარწერები, ნერჟავეიკა, ლითონის ასოებით წარწერა, litonis asoebi, litonis warwerebi, საფლავის ქვაზე ხატვა, ქვაზე ხატვა, პორტრეტი საფლავის ქვაზე, qvaze xatva',
    },
    hero: {
      h1: 'საფლავის ქვაზე დასამონტაჟებელი წარწერები და ქვაზე ხატვა',
      image: '/images/litonis-warwerebi.webp',
      imageAlt: 'ლითონის წარწერები საფლავის ქვაზე',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საფლავის ქვაზე დასამონტაჟებელ წარწერებს სხვადასხვა მასალისგან და ქვაზე ხატვას - პორტრეტების, სიმბოლოებისა და დეკორატიული გამოსახულებების შესრულებას.' },
      { type: 'h2', text: 'წარწერების სახეობები' },
      { type: 'list', items: ['ალუმინის წარწერები', 'ლითონის წარწერები', 'უჟანგავი ფოლადის (ნერჟავეიკის) წარწერები', 'ლატუნის წარწერები'] },
      { type: 'p', text: 'წარწერას შეარჩევთ საფლავის ქვის დიზაინისა და თქვენი ინდივიდუალური მოთხოვნების გათვალისწინებით.' },
      { type: 'h2', text: 'წარწერის დიზაინი' },
      {
        type: 'list', items: [
          'წარწერები სხვადასხვა სტილში და შრიფტით - ქართულ, რუსულ, ინგლისურ ან სხვა ენაზე',
          'კლასიკური და თანამედროვე დიზაინები',
          'ლაზერული ან მექანიკური წარწერა პირდაპირ ქვის ზედაპირზე',
          'დაბადებისა და გარდაცვალების თარიღები, სახელები, ციტატები, ლოცვები ან პერსონალური ტექსტები',
        ],
      },
      { type: 'h2', text: 'მასალები და დამზადების მეთოდები' },
      {
        type: 'list', items: [
          'ასოები მზადდება გამძლე, ამინდისადმი მედეგი მასალებით',
          'თითოეული წარწერა ინდივიდუალურად იგეგმება - მორგებული ქვის ზომაზე, ფორმასა და სტილზე',
          'შერჩევა ხდება პროფესიონალის დახმარებით - სწორი შრიფტის, ზომისა და განლაგების მიხედვით',
        ],
      },
      { type: 'h2', id: 'stone-painting', text: 'საფლავის ქვებზე ხატვა' },
      { type: 'p', text: 'ჩვენ გთავაზობთ საფლავის ქვებზე მაღალხარისხიან და დეტალურ ხატვას, რომელიც სრულყოფილად გადმოსცემს მემორიალის მნიშვნელობას და სახელს. ხატვას პროფესიონალები ასრულებენ სპეციალური, ამინდისადმი გამძლე საღებავებით, რომლებიც წლების განმავლობაში არ ხუნდება.' },
      {
        type: 'list', items: [
          'შავ-თეთრი და ფერადი ხატვა',
          'სასულიერო სიმბოლოები, რელიგიური გამოსახულებები',
          'პერსონალური პორტრეტები და დეკორატიული ელემენტები',
        ],
      },
      { type: 'contact', text: 'დეტალური ინფორმაციის მისაღებად დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Gravestone Inscriptions and Stone Painting | Ritual Service',
      description: 'Aluminium, metal and stainless steel inscriptions for gravestones, portraits and stone painting.',
      keywords: 'grave inscriptions, gravestone inscriptions, metal letters, metal inscriptions, aluminium letters, stainless steel letters, brass letters, headstone lettering, stone painting, gravestone portraits, painting on gravestones',
    },
    hero: {
      h1: 'Gravestone Inscriptions and Stone Painting',
      image: '/images/litonis-warwerebi.webp',
      imageAlt: 'Metal inscriptions on a gravestone',
    },
    blocks: [
      { type: 'p', text: 'We offer inscriptions for mounting on gravestones in a range of materials, together with stone painting, portraits, symbols and decorative images.' },
      { type: 'h2', text: 'Types of inscriptions' },
      { type: 'list', items: ['Aluminium inscriptions', 'Metal inscriptions', 'Stainless steel inscriptions', 'Brass inscriptions'] },
      { type: 'p', text: 'You choose the inscription to suit the design of the gravestone and your individual requirements.' },
      { type: 'h2', text: 'Inscription design' },
      {
        type: 'list', items: [
          'Inscriptions in various styles and fonts - Georgian, Russian, English or other languages',
          'Classical and modern designs',
          'Laser or mechanical engraving directly on the stone surface',
          'Birth and death dates, names, quotes, prayers or personal texts',
        ],
      },
      { type: 'h2', text: 'Materials and manufacturing methods' },
      {
        type: 'list', items: [
          'Letters are made from durable, weather-resistant materials',
          'Each inscription is planned individually - adapted to the size, shape and style of the stone',
          'Selection is made with the help of a professional - according to the right font, size and arrangement',
        ],
      },
      { type: 'h2', id: 'stone-painting', text: 'Stone painting on gravestones' },
      { type: 'p', text: 'We offer high-quality and detailed painting on gravestones, which perfectly conveys the meaning and name of the memorial. The painting is done by professionals using special weather-resistant paints that do not fade over the years.' },
      {
        type: 'list', items: [
          'Black and white and colour painting',
          'Spiritual symbols, religious images',
          'Personal portraits and decorative elements',
        ],
      },
      { type: 'contact', text: 'Contact us for detailed information' },
    ],
  },
  ru: {
    seo: {
      title: 'Надписи на надгробие и роспись на камне | Ритуал Сервис',
      description: 'Надписи из алюминия, металла и нержавеющей стали для надгробий, портреты и роспись на камне.',
      keywords: 'надписи на надгробие, надписи на памятник, металлические буквы, металлические надписи, алюминиевые буквы, буквы из нержавейки, латунные буквы, надписи металлическими буквами, роспись на камне, портрет на надгробии, роспись на надгробии',
    },
    hero: {
      h1: 'Надписи на надгробие и роспись на камне',
      image: '/images/litonis-warwerebi.webp',
      imageAlt: 'Металлические надписи на надгробии',
    },
    blocks: [
      { type: 'p', text: 'Предлагаем надписи для установки на надгробный камень из разных материалов, а также роспись на камне: портреты, символы и декоративные изображения.' },
      { type: 'h2', text: 'Виды надписей' },
      { type: 'list', items: ['Алюминиевые надписи', 'Металлические надписи', 'Надписи из нержавеющей стали (нержавейки)', 'Латунные надписи'] },
      { type: 'p', text: 'Надпись подбирается с учетом дизайна надгробного камня и ваших индивидуальных пожеланий.' },
      { type: 'h2', text: 'Дизайн надписи' },
      {
        type: 'list', items: [
          'Надписи в различных стилях и шрифтах - на грузинском, русском, английском или других языках',
          'Классические и современные дизайны',
          'Лазерная или механическая гравировка непосредственно на поверхности камня',
          'Даты рождения и смерти, имена, цитаты, молитвы или личные тексты',
        ],
      },
      { type: 'h2', text: 'Материалы и методы изготовления' },
      {
        type: 'list', items: [
          'Буквы изготавливаются из прочных, устойчивых к погодным условиям материалов',
          'Каждая надпись продумывается индивидуально - адаптируется к размеру, форме и стилю камня',
          'Выбор производится с помощью профессионала - согласно правильному шрифту, размеру и расположению',
        ],
      },
      { type: 'h2', id: 'stone-painting', text: 'Роспись на надгробных камнях' },
      { type: 'p', text: 'Мы предлагаем высококачественную и детальную роспись на надгробных камнях, которая идеально передает значение и имя мемориала. Роспись выполняют профессионалы специальными, устойчивыми к погоде красками, которые не выцветают на протяжении многих лет.' },
      {
        type: 'list', items: [
          'Черно-белая и цветная роспись',
          'Духовные символы, религиозные изображения',
          'Персональные портреты и декоративные элементы',
        ],
      },
      { type: 'contact', text: 'Свяжитесь с нами для получения подробной информации' },
    ],
  },
};
