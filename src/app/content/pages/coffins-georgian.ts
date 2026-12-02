import { LocalizedPage } from '../types';

/**
 * /products/coffins/georgian (Revision 2) - RESTRUCTURE.md §3.2 section A +
 * the Georgian catalog (all models and prices in the prerendered HTML) and
 * its own ItemList JSON-LD (page-json-ld.ts). Only Georgian models and images.
 * "იტალიური წიფელი/წაბლი/MDF" are Georgian model names (design), not a category.
 */
export const COFFINS_GEORGIAN: LocalizedPage = {
  ka: {
    seo: {
      title: 'ქართული სასახლეები (კუბო)[[ {FROM_PRICE} ლარიდან]] - ფასები | რიტუალ სერვისი',
      description: 'ქართული სასახლეები წიფლის, წაბლის, კაკლის, ფიჭვისა და MDF-ისგან[[ {FROM_PRICE} ლარიდან]]. მოდელები და ფასები, მიტანა თბილისსა და რეგიონებში.',
      keywords: 'ქართული სასახლეები, სასახლის ფასი, სასახლე ფასი, კუბო, კუბოს ფასი, წიფლის სასახლე, წაბლის სასახლე, კაკლის სასახლე, MDF სასახლე, ხის სასახლეები, sasaxleebi, sasaxlis fasi, kubo',
    },
    hero: {
      h1: 'ქართული სასახლეები - მრავალფეროვანი არჩევანი და მაღალი ხარისხი',
      subtitle: '[[სასახლე („კუბო") {FROM_PRICE} ლარიდან]]',
      image: '/images/kuboebi-2.webp',
      imageAlt: 'ქართული სასახლეები',
    },
    blocks: [
      { type: 'p', text: '[[ქართული სასახლეების ფასი იწყება {FROM_PRICE} ლარიდან და დამოკიდებულია გამოყენებულ მასალაზე, დამუშავების ხარისხსა და მოდელის თავისებურებებზე. ]]ვამზადებთ სხვადასხვა კატეგორიის ქართულ სასახლეებს, რაც საშუალებას გაძლევთ, შეარჩიოთ თქვენს მოთხოვნებსა და შესაძლებლობებზე მორგებული მოდელი.' },
      { type: 'p', text: 'ასორტიმენტში წარმოდგენილია როგორც ხელმისაწვდომი ფასის, ისე პრემიუმ კატეგორიის სასახლეები. თითოეული მოდელის დამზადებისას განსაკუთრებულ ყურადღებას ვაქცევთ მასალის შერჩევას, კონსტრუქციის სიმტკიცეს, დეტალების დამუშავებასა და საბოლოო იერსახეს.' },
      { type: 'h2', text: 'მასალები, რომლებისგანაც ვამზადებთ სასახლეებს' },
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
      { type: 'contact', text: 'თუ არ იცით, როგორ შეარჩიოთ, ჩვენი კონსულტანტი დაგეხმარებათ. სასახლის ადგილზე მიტანა შესაძლებელია თბილისსა და რეგიონებში. დეტალებისთვის დაგვიკავშირდით:' },
    ],
  },
  en: {
    seo: {
      title: 'Georgian Coffins[[ from {FROM_PRICE} GEL]] - Prices | Ritual Service',
      description: 'Georgian coffins in beech, chestnut, walnut, pine and MDF[[ from {FROM_PRICE} GEL]]. Models and prices, delivery in Tbilisi and the regions.',
      keywords: 'Georgian coffins, coffin prices, coffin price Tbilisi, beech coffin, chestnut coffin, walnut coffin, MDF coffin, wooden coffins',
    },
    hero: {
      h1: 'Georgian Coffins - Wide Choice and High Quality',
      subtitle: '[[Coffins from {FROM_PRICE} GEL]]',
      image: '/images/kuboebi-2.webp',
      imageAlt: 'Georgian coffins',
    },
    blocks: [
      { type: 'p', text: '[[Georgian coffins start at {FROM_PRICE} GEL; the price depends on the material, the quality of the workmanship and the features of the model. ]]We make Georgian coffins in several categories, so you can choose a model that fits your wishes and your budget.' },
      { type: 'p', text: 'The range includes both affordable and premium coffins. For every model we pay particular attention to the choice of material, the strength of the construction, the finishing of the details and the final appearance.' },
      { type: 'h2', text: 'Materials we make our coffins from' },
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
      { type: 'contact', text: 'If you are not sure how to choose, our consultant will help you. Coffins can be delivered in Tbilisi and the regions. For details, please call:' },
    ],
  },
  ru: {
    seo: {
      title: 'Грузинские гробы[[ от {FROM_PRICE} лари]] - цены | Ритуал Сервис',
      description: 'Грузинские гробы из бука, каштана, ореха, сосны и МДФ[[ от {FROM_PRICE} лари]]. Модели и цены, доставка по Тбилиси и регионам.',
      keywords: 'грузинские гробы, цены на гробы, гроб цена Тбилиси, гроб из бука, гроб из каштана, гроб из ореха, гроб МДФ, деревянные гробы',
    },
    hero: {
      h1: 'Грузинские гробы - большой выбор и высокое качество',
      subtitle: '[[Гроб от {FROM_PRICE} лари]]',
      image: '/images/kuboebi-2.webp',
      imageAlt: 'Грузинские гробы',
    },
    blocks: [
      { type: 'p', text: '[[Цены на грузинские гробы начинаются от {FROM_PRICE} лари и зависят от материала, качества обработки и особенностей модели. ]]Мы изготавливаем грузинские гробы разных категорий, чтобы вы могли выбрать модель, соответствующую вашим пожеланиям и возможностям.' },
      { type: 'p', text: 'В ассортименте есть гробы как доступной, так и премиальной категории. При изготовлении каждой модели мы уделяем особое внимание выбору материала, прочности конструкции, обработке деталей и внешнему виду.' },
      { type: 'h2', text: 'Материалы, из которых мы изготавливаем гробы' },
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
      { type: 'contact', text: 'Если вы не знаете, как выбрать, вам поможет наш консультант. Доставка гроба возможна по Тбилиси и регионам. За подробностями обращайтесь:' },
    ],
  },
};
