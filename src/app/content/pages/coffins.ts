import { LocalizedPage } from '../types';

/**
 * /products/coffins - one page, two sections (#georgian, #ukrainian), both
 * fully in the prerendered HTML (RESTRUCTURE.md §3.2). All "from X GEL"
 * phrases come from getFromPrice() via {FROM_PRICE} inside [[ ]].
 * The patriarch sentence is about the TYPE of coffin; never use it in meta/schema.
 */
export const COFFINS_PAGE: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასახლეები (კუბო)[[ {FROM_PRICE} ლარიდან]] - ქართული და უკრაინული | რიტუალ სერვისი',
      description: 'ქართული სასახლეები წიფლის, წაბლის, კაკლისა და MDF-ისგან[[ {FROM_PRICE} ლარიდან]] და უკრაინული პრემიუმ სასახლეები. მიტანა თბილისსა და რეგიონებში.',
      keywords: 'სასახლეები, სასახლე, კუბო, კუბოები, სასახლე კუბოები, სასახლის ფასი, ქართული სასახლეები, უკრაინული სასახლეები, ხის სასახლეები, წიფლის სასახლე, წაბლის სასახლე, კაკლის სასახლე, MDF სასახლე, sasaxleebi, sasaxle, kubo, sarkofagi',
    },
    hero: {
      h1: 'სასახლეები - ქართული და უკრაინული წარმოების',
      image: '/images/kuboebi-3.webp',
      imageAlt: 'სასახლეები - ქართული და უკრაინული წარმოების',
    },
    blocks: [
      { type: 'p', text: 'რიტუალ სერვისში წარმოდგენილია ქართული და უკრაინული წარმოების სასახლეები - ხელმისაწვდომი ფასის მოდელებიდან პრემიუმ კოლექციამდე.[[ ქართული სასახლეების ფასი იწყება {FROM_PRICE} ლარიდან.]]' },
      {
        type: 'switcher', items: [
          { label: 'ქართული სასახლეები', fragment: 'georgian' },
          { label: 'უკრაინული სასახლეები', fragment: 'ukrainian' },
        ],
      },
      {
        type: 'section', id: 'georgian', blocks: [
          { type: 'h2', text: 'ქართული სასახლეები - მრავალფეროვანი არჩევანი და მაღალი ხარისხი' },
          { type: 'p', strong: true, text: '[[სასახლე („კუბო") {FROM_PRICE} ლარიდან]]' },
          { type: 'p', text: '[[ქართული სასახლეების ფასი იწყება {FROM_PRICE} ლარიდან და დამოკიდებულია გამოყენებულ მასალაზე, დამუშავების ხარისხსა და მოდელის თავისებურებებზე. ]]ვამზადებთ სხვადასხვა კატეგორიის ქართულ სასახლეებს, რაც საშუალებას გაძლევთ, შეარჩიოთ თქვენს მოთხოვნებსა და შესაძლებლობებზე მორგებული მოდელი.' },
          { type: 'p', text: 'ასორტიმენტში წარმოდგენილია როგორც ხელმისაწვდომი ფასის, ისე პრემიუმ კატეგორიის სასახლეები. თითოეული მოდელის დამზადებისას განსაკუთრებულ ყურადღებას ვაქცევთ მასალის შერჩევას, კონსტრუქციის სიმტკიცეს, დეტალების დამუშავებასა და საბოლოო იერსახეს.' },
          { type: 'h3', text: 'მასალები, რომლებისგანაც ვამზადებთ სასახლეებს' },
          {
            type: 'list', items: [
              { title: 'წაბლი', text: 'ბუნებრივი ტექსტურითა და გამორჩეული ვიზუალით.' },
              { title: 'ფიჭვი', text: 'პრაქტიკული და ხელმისაწვდომი მასალა.' },
              { title: 'კაკალი', text: 'დახვეწილი ფაქტურისა და კეთილშობილი იერსახის ხე.' },
              { title: 'წიფელი', text: 'სიმტკიცითა და გამძლეობით გამორჩეული მასალა.' },
              { title: 'MDF', text: 'თანამედროვე მასალა, რომელიც დიზაინის მრავალფეროვნების საშუალებას იძლევა.' },
              { title: 'შერეული მასალა', text: 'სხვადასხვა მასალის კომბინაციით დამზადებული მოდელები.' },
            ],
          },
          { type: 'p', text: 'სასახლის ფასი იზრდება გამოყენებული მასალის, ხარისხისა და შესრულების დონის შესაბამისად. კონკრეტული მოდელები და ფასები იხილეთ ქვემოთ, კატალოგში.' },
          { type: 'catalog', group: 'georgian', title: 'ქართული წარმოების სასახლეები[[ - {FROM_PRICE} ლარიდან]]' },
        ],
      },
      {
        type: 'section', id: 'ukrainian', blocks: [
          { type: 'h2', text: 'უკრაინული სასახლეები - პრემიუმ ხარისხი და გამორჩეული დიზაინი' },
          { type: 'p', text: 'გთავაზობთ უკრაინული წარმოების პრემიუმ კატეგორიის სასახლეებს, რომლებიც გამოირჩევა დახვეწილი დიზაინით, განსაკუთრებული მასალებითა და შესრულების მაღალი სტანდარტით.' },
          { type: 'p', text: 'კოლექციაში წარმოდგენილია უმაღლესი ხარისხის კაკლისა და წაბლისგან დამზადებული სასახლეები, ასევე პრემიუმ შერეული მასალის მოდელები.' },
          { type: 'p', text: 'თითოეული მოდელი შექმნილია ტრადიციული ესთეტიკისა და მაღალი საწარმოო სტანდარტების გათვალისწინებით - დეტალების ზედმიწევნითი დამუშავებითა და მასალის გამორჩეული ხარისხით. ეს არჩევანია მათთვის, ვინც უპირატესობას განსაკუთრებულ ხარისხსა და დახვეწილ დიზაინს ანიჭებს.' },
          { type: 'p', strong: true, text: 'ამ ტიპის უკრაინული სასახლეები არაერთი ცნობილი ადამიანის დაკრძალვისას გამოიყენებოდა, მათ შორის საქართველოს კათოლიკოს-პატრიარქის დაკრძალვისასაც.' },
          { type: 'highlight', text: 'ჩვენი პრემიუმ კოლექცია აერთიანებს უმაღლესი ხარისხის მასალებს, დახვეწილ დიზაინსა და ყურადღებას თითოეული დეტალის მიმართ.' },
          { type: 'catalog', group: 'ukrainian', title: 'უკრაინული წარმოების სასახლეები - ფასები' },
        ],
      },
      { type: 'contact', text: 'თუ არ იცით, როგორ შეარჩიოთ, ჩვენი კონსულტანტი დაგეხმარებათ. სასახლის ადგილზე მიტანა შესაძლებელია თბილისსა და რეგიონებში. დეტალებისთვის დაგვიკავშირდით:' },
    ],
  },
  en: {
    seo: {
      title: 'Coffins[[ from {FROM_PRICE} GEL]] - Georgian and Ukrainian | Ritual Service',
      description: 'Georgian coffins in beech, chestnut, walnut and MDF[[ from {FROM_PRICE} GEL]] and premium Ukrainian coffins. Delivery in Tbilisi and the regions.',
      keywords: 'coffins, coffin, coffin prices, Georgian coffins, Ukrainian coffins, wooden coffins, beech coffin, chestnut coffin, walnut coffin, MDF coffin, coffins Tbilisi',
    },
    hero: {
      h1: 'Coffins - Georgian and Ukrainian Made',
      image: '/images/kuboebi-3.webp',
      imageAlt: 'Coffins - Georgian and Ukrainian made',
    },
    blocks: [
      { type: 'p', text: 'Ritual Service offers Georgian and Ukrainian made coffins - from affordable models to a premium collection.[[ Georgian coffins start at {FROM_PRICE} GEL.]]' },
      {
        type: 'switcher', items: [
          { label: 'Georgian coffins', fragment: 'georgian' },
          { label: 'Ukrainian coffins', fragment: 'ukrainian' },
        ],
      },
      {
        type: 'section', id: 'georgian', blocks: [
          { type: 'h2', text: 'Georgian Coffins - Wide Choice and High Quality' },
          { type: 'p', strong: true, text: '[[Coffins from {FROM_PRICE} GEL]]' },
          { type: 'p', text: '[[Georgian coffins start at {FROM_PRICE} GEL; the price depends on the material, the quality of the workmanship and the features of the model. ]]We make Georgian coffins in several categories, so you can choose a model that fits your wishes and your budget.' },
          { type: 'p', text: 'The range includes both affordable and premium coffins. For every model we pay particular attention to the choice of material, the strength of the construction, the finishing of the details and the final appearance.' },
          { type: 'h3', text: 'Materials we make our coffins from' },
          {
            type: 'list', items: [
              { title: 'Chestnut', text: 'natural texture and a distinctive look.' },
              { title: 'Pine', text: 'a practical and affordable material.' },
              { title: 'Walnut', text: 'a wood with a refined grain and a noble appearance.' },
              { title: 'Beech', text: 'a material known for its strength and durability.' },
              { title: 'MDF', text: 'a modern material that allows a wide variety of designs.' },
              { title: 'Mixed materials', text: 'models made from a combination of different materials.' },
            ],
          },
          { type: 'p', text: 'The price of a coffin rises with the material, the quality and the level of craftsmanship. See the specific models and prices in the catalog below.' },
          { type: 'catalog', group: 'georgian', title: 'Georgian made coffins[[ - from {FROM_PRICE} GEL]]' },
        ],
      },
      {
        type: 'section', id: 'ukrainian', blocks: [
          { type: 'h2', text: 'Ukrainian Coffins - Premium Quality and Distinctive Design' },
          { type: 'p', text: 'We offer premium Ukrainian made coffins, distinguished by refined design, exceptional materials and a high standard of craftsmanship.' },
          { type: 'p', text: 'The collection includes coffins made of top-quality walnut and chestnut, as well as premium mixed-material models.' },
          { type: 'p', text: 'Every model is created with traditional aesthetics and high manufacturing standards in mind - with meticulous finishing of every detail and materials of outstanding quality. It is the choice for those who value exceptional quality and refined design.' },
          { type: 'p', strong: true, text: 'This type of Ukrainian coffin has been used at the funerals of many well-known people, including the funeral of the Catholicos-Patriarch of Georgia.' },
          { type: 'highlight', text: 'Our premium collection brings together the finest materials, refined design and attention to every detail.' },
          { type: 'catalog', group: 'ukrainian', title: 'Ukrainian made coffins - prices' },
        ],
      },
      { type: 'contact', text: 'If you are not sure how to choose, our consultant will help you. Coffins can be delivered in Tbilisi and the regions. For details, please call:' },
    ],
  },
  ru: {
    seo: {
      title: 'Гробы[[ от {FROM_PRICE} лари]] - грузинские и украинские | Ритуал Сервис',
      description: 'Грузинские гробы из бука, каштана, ореха и МДФ[[ от {FROM_PRICE} лари]] и украинские гробы премиум-класса. Доставка по Тбилиси и регионам.',
      keywords: 'гробы, гроб, цены на гробы, грузинские гробы, украинские гробы, деревянные гробы, гроб из бука, гроб из каштана, гроб из ореха, гроб МДФ, гробы Тбилиси',
    },
    hero: {
      h1: 'Гробы - грузинского и украинского производства',
      image: '/images/kuboebi-3.webp',
      imageAlt: 'Гробы - грузинского и украинского производства',
    },
    blocks: [
      { type: 'p', text: 'В Ритуал Сервис представлены гробы грузинского и украинского производства - от моделей по доступной цене до премиальной коллекции.[[ Цены на грузинские гробы начинаются от {FROM_PRICE} лари.]]' },
      {
        type: 'switcher', items: [
          { label: 'Грузинские гробы', fragment: 'georgian' },
          { label: 'Украинские гробы', fragment: 'ukrainian' },
        ],
      },
      {
        type: 'section', id: 'georgian', blocks: [
          { type: 'h2', text: 'Грузинские гробы - большой выбор и высокое качество' },
          { type: 'p', strong: true, text: '[[Гроб от {FROM_PRICE} лари]]' },
          { type: 'p', text: '[[Цены на грузинские гробы начинаются от {FROM_PRICE} лари и зависят от материала, качества обработки и особенностей модели. ]]Мы изготавливаем грузинские гробы разных категорий, чтобы вы могли выбрать модель, соответствующую вашим пожеланиям и возможностям.' },
          { type: 'p', text: 'В ассортименте есть гробы как доступной, так и премиальной категории. При изготовлении каждой модели мы уделяем особое внимание выбору материала, прочности конструкции, обработке деталей и внешнему виду.' },
          { type: 'h3', text: 'Материалы, из которых мы изготавливаем гробы' },
          {
            type: 'list', items: [
              { title: 'Каштан', text: 'природная текстура и выразительный вид.' },
              { title: 'Сосна', text: 'практичный и доступный материал.' },
              { title: 'Орех', text: 'древесина с изысканной фактурой и благородным видом.' },
              { title: 'Бук', text: 'материал, отличающийся прочностью и долговечностью.' },
              { title: 'МДФ', text: 'современный материал, позволяющий разнообразие дизайна.' },
              { title: 'Смешанные материалы', text: 'модели, изготовленные из сочетания разных материалов.' },
            ],
          },
          { type: 'p', text: 'Цена гроба растет в зависимости от материала, качества и уровня исполнения. Конкретные модели и цены смотрите ниже, в каталоге.' },
          { type: 'catalog', group: 'georgian', title: 'Гробы грузинского производства[[ - от {FROM_PRICE} лари]]' },
        ],
      },
      {
        type: 'section', id: 'ukrainian', blocks: [
          { type: 'h2', text: 'Украинские гробы - премиальное качество и особый дизайн' },
          { type: 'p', text: 'Мы предлагаем гробы украинского производства премиум-класса, которые отличаются изысканным дизайном, особыми материалами и высоким стандартом исполнения.' },
          { type: 'p', text: 'В коллекции представлены гробы из ореха и каштана высшего качества, а также премиальные модели из смешанных материалов.' },
          { type: 'p', text: 'Каждая модель создана с учетом традиционной эстетики и высоких производственных стандартов - с тщательной обработкой деталей и материалами исключительного качества. Это выбор для тех, кто ценит особое качество и изысканный дизайн.' },
          { type: 'p', strong: true, text: 'Гробы этого типа использовались на похоронах многих известных людей, в том числе на похоронах Католикоса-Патриарха Грузии.' },
          { type: 'highlight', text: 'Наша премиальная коллекция объединяет материалы высшего качества, изысканный дизайн и внимание к каждой детали.' },
          { type: 'catalog', group: 'ukrainian', title: 'Гробы украинского производства - цены' },
        ],
      },
      { type: 'contact', text: 'Если вы не знаете, как выбрать, вам поможет наш консультант. Доставка гроба возможна по Тбилиси и регионам. За подробностями обращайтесь:' },
    ],
  },
};
