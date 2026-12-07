import { LocalizedPage } from '../types';

/**
 * /products/cemetery-accessories (C7). Listed in both the products and the cemetery menu.
 * 2026-12-07: client text (intro, "რას გთავაზობთ", links) above the catalog;
 * it replaces the former intro list and "ჩვენ გთავაზობთ" cards.
 */
export const CEMETERY_ACCESSORIES: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები | რიტუალ სერვისი',
      description: 'გრანიტისა და მარმარილოს სასაფლაოს აქსესუარები: სასანთლე სახლი, ვაზა ყვავილებისთვის, ჯვრები, ფოტო და წარწერა ქვაზე.',
      // TEMP-HIDDEN: artificial-flowers - restore: keywords: 'სასაფლაოს აქსესუარები, სასანთლეები, საყვავილეები, ჯვრები, ხელოვნური ყვავილები, საყვავილე კონსტრუქციები, მარმარილოს აქსესუარები, sasaflaos aqsesuarebi, sasapleos akseesuarebi, jvrebi',
      keywords: 'სასაფლაოს აქსესუარები, სასანთლეები, საყვავილეები, ჯვრები, საყვავილე კონსტრუქციები, მარმარილოს აქსესუარები, sasaflaos aqsesuarebi, sasapleos akseesuarebi, jvrebi',
    },
    hero: {
      h1: 'სასაფლაოს აქსესუარები',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები',
    },
    blocks: [
      { type: 'p', text: 'სასაფლაოს აქსესუარები საფლავის მოწყობას ასრულებს და გარდაცვლილის ხსოვნას ღირსეულად ინახავს. გთავაზობთ გრანიტისა და მარმარილოს აქსესუარებს, რომლებიც საფლავის ქვასა და მოპირკეთებას შეეხამება.' },
      { type: 'h2', text: 'რას გთავაზობთ' },
      {
        type: 'list', items: [
          { title: 'სასანთლე სახლი', text: 'გრანიტის, სანთელს ქარისა და წვიმისგან იცავს.' },
          { title: 'ვაზა ყვავილებისთვის', text: 'გრანიტის, მყარი და ამინდისადმი მდგრადი.' },
          { title: 'ჯვრები', text: 'თეთრი და ნაცრისფერი მარმარილოს, ასევე შავი გრანიტის.' },
          { title: 'ფოტო და წარწერა', text: 'გარდაცვლილის ფოტო და წარწერა ქვაზე.' },
        ],
      },
      { type: 'p', text: 'აქსესუარები შეგიძლიათ შეარჩიოთ ცალკე ან საფლავის ქვასთან ერთად - იხილეთ [საფლავის ქვები და მონტაჟი](page:grave-stones) და [საფლავის წარწერა](page:metal-letters). შერჩევისა და ფასის დასაზუსტებლად დაგვიკავშირდით ნომერზე {PHONE}.' },
      { type: 'pageGallery' },
      { type: 'p', text: 'გვაქვს სხვადასხვა დიზაინისა და სტილის აქსესუარები, რომლებიც დაგეხმარებათ საფლავის ტერიტორიის მოწესრიგებასა და გაფორმებაში.' },
      { type: 'p', text: 'აქსესუარები ქმნის მთლიან, სუფთა და მოწესრიგებულ გარემოს, სადაც ახლობლებს შეუძლიათ ღირსეულად გამოხატონ პატივისცემა.' },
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
      description: 'Granite and marble cemetery accessories: candle houses, flower vases, crosses, a photo and an inscription on the stone.',
      // TEMP-HIDDEN: artificial-flowers - restore: keywords: 'cemetery accessories, grave accessories, candle holders, flower vases, crosses, artificial flowers, marble accessories, Tbilisi',
      keywords: 'cemetery accessories, grave accessories, candle holders, flower vases, crosses, marble accessories, Tbilisi',
    },
    hero: {
      h1: 'Cemetery Accessories',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'Cemetery accessories - candle holders, flower vases, crosses',
    },
    blocks: [
      { type: 'p', text: 'Cemetery accessories complete the arrangement of a grave and preserve the memory of the deceased with dignity. We offer granite and marble accessories that match the gravestone and the grave cladding.' },
      { type: 'h2', text: 'What we offer' },
      {
        type: 'list', items: [
          { title: 'Candle house', text: 'granite, protects the candle from wind and rain.' },
          { title: 'Flower vase', text: 'granite, solid and weather-resistant.' },
          { title: 'Crosses', text: 'white and grey marble, as well as black granite.' },
          { title: 'Photo and inscription', text: 'a photo of the deceased and an inscription on the stone.' },
        ],
      },
      { type: 'p', text: 'You can choose accessories on their own or together with a gravestone - see [Gravestones and Installation](page:grave-stones) and [grave inscriptions](page:metal-letters). To choose accessories and confirm the price, call us at {PHONE}.' },
      { type: 'pageGallery' },
      { type: 'p', text: 'We have accessories in different designs and styles that help you keep the grave site tidy and decorate it.' },
      { type: 'p', text: 'Accessories create a complete, clean and orderly setting where relatives can pay their respects with dignity.' },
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
      description: 'Кладбищенские аксессуары из гранита и мрамора: лампадка-домик, ваза для цветов, кресты, фото и надпись на камне.',
      // TEMP-HIDDEN: artificial-flowers - restore: keywords: 'кладбищенские аксессуары, аксессуары для могилы, подсвечники, вазы для цветов, кресты, искусственные цветы, мраморные аксессуары, Тбилиси',
      keywords: 'кладбищенские аксессуары, аксессуары для могилы, подсвечники, вазы для цветов, кресты, мраморные аксессуары, Тбилиси',
    },
    hero: {
      h1: 'Кладбищенские аксессуары',
      image: '/images/saflavis-aqsesuarebi1.jpeg',
      imageAlt: 'Кладбищенские аксессуары - подсвечники, вазы, кресты',
    },
    blocks: [
      { type: 'p', text: 'Кладбищенские аксессуары завершают обустройство могилы и достойно хранят память об усопшем. Предлагаем аксессуары из гранита и мрамора, которые сочетаются с надгробным камнем и облицовкой.' },
      { type: 'h2', text: 'Что мы предлагаем' },
      {
        type: 'list', items: [
          { title: 'Лампадка-домик', text: 'из гранита, защищает свечу от ветра и дождя.' },
          { title: 'Ваза для цветов', text: 'из гранита, прочная и устойчивая к непогоде.' },
          { title: 'Кресты', text: 'из белого и серого мрамора, а также из черного гранита.' },
          { title: 'Фото и надпись', text: 'фотография усопшего и надпись на камне.' },
        ],
      },
      { type: 'p', text: 'Аксессуары можно выбрать отдельно или вместе с надгробным камнем - смотрите [Надгробные камни и установка](page:grave-stones) и [надпись на надгробии](page:metal-letters). Чтобы подобрать аксессуары и уточнить цену, позвоните нам по номеру {PHONE}.' },
      { type: 'pageGallery' },
      { type: 'p', text: 'У нас есть аксессуары разного дизайна и стиля, которые помогут привести в порядок и украсить место захоронения.' },
      { type: 'p', text: 'Аксессуары создают целостную, чистую и упорядоченную обстановку, где близкие могут достойно выразить уважение.' },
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
