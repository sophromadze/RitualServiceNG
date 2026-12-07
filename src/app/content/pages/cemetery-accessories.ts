import { LocalizedPage } from '../types';

/** /products/cemetery-accessories (C7). Listed in both the products and the cemetery menu. */
export const CEMETERY_ACCESSORIES: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები | რიტუალ სერვისი',
      description: 'სასანთლეები, საყვავილეები, ჯვრები და ხელოვნური ყვავილები სხვადასხვა დიზაინით.',
      keywords: 'სასაფლაოს აქსესუარები, სასანთლეები, საყვავილეები, ჯვრები, ხელოვნური ყვავილები, საყვავილე კონსტრუქციები, მარმარილოს აქსესუარები, sasaflaos aqsesuarebi, sasapleos akseesuarebi, jvrebi',
    },
    hero: {
      h1: 'სასაფლაოს აქსესუარები',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ სასაფლაოს მოსაწყობად საჭირო სხვადასხვა აქსესუარს:' },
      { type: 'list', items: ['სასანთლეები', 'საყვავილეები', 'ჯვრები', 'ხელოვნური ყვავილები'] },
      { type: 'p', text: 'გვაქვს სხვადასხვა დიზაინისა და სტილის აქსესუარები, რომლებიც დაგეხმარებათ საფლავის ტერიტორიის მოწესრიგებასა და გაფორმებაში.' },
      { type: 'p', text: 'აქსესუარები ქმნის მთლიან, სუფთა და მოწესრიგებულ გარემოს, სადაც ახლობლებს შეუძლიათ ღირსეულად გამოხატონ პატივისცემა.' },
      { type: 'h2', text: 'ჩვენ გთავაზობთ' },
      {
        type: 'cards', items: [
          { title: 'ჯვრები', text: 'მარმარილოსა და ხის - ტრადიციული და თანამედროვე ფორმებით, სხვადასხვა ზომასა და დიზაინში.' },
          { title: 'საყვავილე კონსტრუქციები', text: 'ლითონის, ქვის ან კერამიკის, რომლებიც უზრუნველყოფს მუდმივ სისუფთავეს და სიმშვიდეს საფლავზე.' },
          { title: 'სასანთლეები', text: 'მარტივი და ორნამენტული ვარიანტები, რომლებიც თვეობით ინარჩუნებენ სიმყუდროვეს და ლოცვის სივრცეს.' },
          { title: 'მარმარილოს აქსესუარები', text: 'ქვის ლარნაკები, ხსოვნის ქვის დაფები, ბორდიურები და სხვა ელემენტები, მორგებული საფლავის დიზაინზე.' },
        ],
      },
      { type: 'h2', text: 'რატომ უნდა აირჩიოთ ჩვენი პროდუქტი?' },
      {
        type: 'list', items: [
          'ხარისხიანი, გამძლე მასალები - ამინდისა და დროის მიმართ მდგრადობა',
          'არჩევანის მრავალფეროვნება - ტრადიციული და ინდივიდუალური დიზაინები',
          'დახმარება სწორ არჩევანში - კონსულტაცია სპეციალისტებისგან',
          'ადგილზე მიტანა და მონტაჟი თბილისსა და რეგიონებში',
        ],
      },
      { type: 'p', text: 'გააუმჯობესეთ მემორიალის იერსახე დეტალებით, რომლებიც სიწმინდისა და სიყვარულის ნიშნებად რჩება მრავალი წლის განმავლობაში.' },
      { type: 'link', pageId: 'cemetery-cross', text: 'სასაფლაოს ხის ჯვარი' },
      { type: 'contact', text: 'დეტალებისთვის დაგვიკავშირდით:' },
    ],
  },
  en: {
    seo: {
      title: 'Cemetery Accessories - Candle Holders, Flower Vases, Crosses | Ritual Service',
      description: 'Candle holders, flower vases, crosses and artificial flowers in a variety of designs.',
      keywords: 'cemetery accessories, grave accessories, candle holders, flower vases, crosses, artificial flowers, marble accessories, Tbilisi',
    },
    hero: {
      h1: 'Cemetery Accessories',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'Cemetery accessories - candle holders, flower vases, crosses',
    },
    blocks: [
      { type: 'p', text: 'We offer a range of accessories for arranging a grave:' },
      { type: 'list', items: ['Candle holders', 'Flower vases', 'Crosses', 'Artificial flowers'] },
      { type: 'p', text: 'We have accessories in different designs and styles that help you keep the grave site tidy and decorate it.' },
      { type: 'p', text: 'Accessories create a complete, clean and orderly setting where relatives can pay their respects with dignity.' },
      { type: 'h2', text: 'We offer' },
      {
        type: 'cards', items: [
          { title: 'Crosses', text: 'Marble and wooden crosses - traditional and modern forms, various sizes and designs.' },
          { title: 'Flower structures', text: 'Metal, stone or ceramic structures that keep the grave clean and peaceful.' },
          { title: 'Candlesticks', text: 'Simple and ornamental variants that keep a quiet place for prayer for months.' },
          { title: 'Marble accessories', text: 'Stone vases, memorial stone plaques, borders and other elements, adapted to the grave design.' },
        ],
      },
      { type: 'h2', text: 'Why choose our products?' },
      {
        type: 'list', items: [
          'Quality, durable materials - resistant to weather and time',
          'Variety of choice - traditional and individual designs',
          'Help with the right choice - consultation from specialists',
          'On-site delivery and installation in Tbilisi and the regions',
        ],
      },
      { type: 'p', text: 'Enhance the memorial with details that remain signs of holiness and love for many years.' },
      { type: 'link', pageId: 'cemetery-cross', text: 'Wooden grave cross' },
      { type: 'contact', text: 'Contact us for details:' },
    ],
  },
  ru: {
    seo: {
      title: 'Кладбищенские аксессуары - подсвечники, вазы, кресты | Ритуал Сервис',
      description: 'Подсвечники, вазы для цветов, кресты и искусственные цветы разного дизайна.',
      keywords: 'кладбищенские аксессуары, аксессуары для могилы, подсвечники, вазы для цветов, кресты, искусственные цветы, мраморные аксессуары, Тбилиси',
    },
    hero: {
      h1: 'Кладбищенские аксессуары',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'Кладбищенские аксессуары - подсвечники, вазы, кресты',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем различные аксессуары для обустройства могилы:' },
      { type: 'list', items: ['Подсвечники', 'Вазы для цветов', 'Кресты', 'Искусственные цветы'] },
      { type: 'p', text: 'У нас есть аксессуары разного дизайна и стиля, которые помогут привести в порядок и украсить место захоронения.' },
      { type: 'p', text: 'Аксессуары создают целостную, чистую и упорядоченную обстановку, где близкие могут достойно выразить уважение.' },
      { type: 'h2', text: 'Мы предлагаем' },
      {
        type: 'cards', items: [
          { title: 'Кресты', text: 'Мраморные и деревянные кресты - традиционные и современные формы, различные размеры и дизайн.' },
          { title: 'Цветочные конструкции', text: 'Металлические, каменные или керамические конструкции, которые обеспечивают постоянную чистоту и покой на могиле.' },
          { title: 'Подсвечники', text: 'Простые и орнаментальные варианты, которые месяцами сохраняют уют и пространство для молитвы.' },
          { title: 'Мраморные аксессуары', text: 'Каменные вазы, мемориальные каменные доски, бордюры и другие элементы, адаптированные к дизайну могилы.' },
        ],
      },
      { type: 'h2', text: 'Почему стоит выбрать наш продукт?' },
      {
        type: 'list', items: [
          'Качественные, прочные материалы - устойчивость к погоде и времени',
          'Разнообразие выбора - традиционные и индивидуальные дизайны',
          'Помощь в правильном выборе - консультация специалистов',
          'Доставка и установка на месте в Тбилиси и регионах',
        ],
      },
      { type: 'p', text: 'Улучшите внешний вид мемориала деталями, которые остаются знаками святости и любви на долгие годы.' },
      { type: 'link', pageId: 'cemetery-cross', text: 'Деревянный крест на могилу' },
      { type: 'contact', text: 'Свяжитесь с нами для деталей:' },
    ],
  },
};
