import { LocalizedPage } from '../types';

/**
 * /products/cemetery-cross - "სასაფლაოს ხის ჯვარი". Split from the former
 * combined /products/wooden-crosses page (2026-12-07), which now redirects
 * here. Menu + breadcrumb: cemetery. Counterpart: /products/hand-cross.
 */
export const CEMETERY_CROSS: LocalizedPage = {
  ka: {
    seo: {
      title: 'სასაფლაოს ხის ჯვარი - ჯვარი საფლავზე | რიტუალ სერვისი',
      description: 'საფლავზე დასადგამი ხის ჯვარი {MIN_PRICE:cemetery-cross} ₾-დან - გრძელი ღეროთი და წაწვეტებული ქვედა ნაწილით. ფოტო, დანიშნულება და დახმარება შერჩევაში.',
      keywords: 'სასაფლაოს ჯვარი, სასაფლაოს ხის ჯვარი, ხის ჯვარი, ჯვარი საფლავზე, საფლავის ჯვარი, xis jvari, saflavis jvari',
    },
    hero: {
      h1: 'სასაფლაოს ხის ჯვარი',
      image: '/images/wood-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'სასაფლაოს ხის ჯვარი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საფლავზე დასადგამ ხის ჯვარს, რომელიც დაკრძალვის დღიდან საფლავის მუდმივ მოწყობამდე ადგილს აღნიშნავს. ჯვარს სასაფლაოზე მოგაწვდით.' },
      { type: 'h2', text: 'სასაფლაოს ჯვრის დანიშნულება' },
      { type: 'p', text: 'სასაფლაოს ჯვარი საფლავზე დასადგამად გამოიყენება. მართლმადიდებლურ ტრადიციაში საფლავზე ჯვრის დადგმასა და კურთხევას გარდაცვლილის მოსახსენებელი ლოცვაც უკავშირდება. ფოტოზე წარმოდგენილია გრძელი ღეროსა და წაწვეტებული ქვედა ნაწილის მქონე ხის ჯვარი.' },
      { type: 'image', src: '/images/wood-cross1.jpeg', alt: 'სასაფლაოს ხის ჯვარი' },
      { type: 'h2', text: 'როგორ შევარჩიოთ სასაფლაოს ჯვარი?' },
      { type: 'p', text: 'შერჩევისას გაითვალისწინეთ ჯვრის სიმაღლე, ნიადაგი და სასაფლაოს პირობები, ასევე ის, როდის გეგმავთ საფლავის ქვის დადგმას. ზომა, ფასი, ხელმისაწვდომობა და მიწოდების პირობები შეკვეთამდე ჩვენთან დააზუსტეთ. ჯვრის კურთხევა სასურველია მოძღვართან შეათანხმოთ.' },
      { type: 'prices' },
      { type: 'link', pageId: 'cemetery-services', text: 'სასაფლაოს მომსახურება' },
      { type: 'link', pageId: 'hand-cross', text: 'ასევე იხილეთ: ხელის ხის ჯვარი' },
      { type: 'contact', text: 'სასაფლაოს ჯვრის შერჩევისა და მიწოდების შესახებ დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Wooden Grave Cross - Cross for the Grave | Ritual Service',
      description: 'A wooden grave cross from {MIN_PRICE:cemetery-cross} GEL, with a long shaft and a pointed lower end, placed at the burial site. Photo, purpose and help choosing.',
      keywords: 'grave cross, wooden grave cross, wooden cross, cemetery cross, cross for the grave, Tbilisi',
    },
    hero: {
      h1: 'Wooden Grave Cross',
      image: '/images/wood-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'Wooden grave cross',
    },
    blocks: [
      { type: 'p', text: 'We offer a wooden cross for the grave, marking the burial site from the day of the funeral until a permanent memorial is installed. We deliver the cross to the cemetery.' },
      { type: 'h2', text: 'What a grave cross is for' },
      { type: 'p', text: 'A grave cross is intended for placement at the burial site. In Orthodox tradition, prayers for the departed may accompany the dedication and blessing of a grave cross. The photo shows a wooden cross with a long shaft and a pointed lower end.' },
      { type: 'image', src: '/images/wood-cross1.jpeg', alt: 'Wooden grave cross' },
      { type: 'h2', text: 'Choosing a grave cross' },
      { type: 'p', text: 'Consider the height of the cross, the ground and the cemetery conditions, and when you plan to install a gravestone. Please confirm dimensions, price, availability and delivery with us before ordering. Discuss the blessing of the cross with your priest.' },
      { type: 'prices' },
      { type: 'link', pageId: 'cemetery-services', text: 'Cemetery services' },
      { type: 'link', pageId: 'hand-cross', text: 'See also: wooden hand cross' },
      { type: 'contact', text: 'Contact us for help choosing a grave cross and arranging delivery' },
    ],
  },
  ru: {
    seo: {
      title: 'Деревянный крест на могилу | Ритуал Сервис',
      description: 'Деревянный крест на могилу от {MIN_PRICE:cemetery-cross} лари - с длинным стержнем и заостренной нижней частью. Фото, назначение и помощь в выборе.',
      keywords: 'крест на могилу, деревянный крест на могилу, деревянный крест, надмогильный крест, Тбилиси',
    },
    hero: {
      h1: 'Деревянный крест на могилу',
      image: '/images/wood-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'Деревянный крест на могилу',
    },
    blocks: [
      { type: 'p', text: 'Предлагаем деревянный крест для установки на могиле - он отмечает место захоронения со дня похорон до установки постоянного памятника. Доставляем крест на кладбище.' },
      { type: 'h2', text: 'Назначение надмогильного креста' },
      { type: 'p', text: 'Крест предназначен для установки на месте захоронения. В православной традиции освящение надмогильного креста может сопровождаться молитвой об усопшем. На фотографии представлен деревянный крест с длинным стержнем и заостренной нижней частью.' },
      { type: 'image', src: '/images/wood-cross1.jpeg', alt: 'Деревянный крест на могилу' },
      { type: 'h2', text: 'Как выбрать крест на могилу' },
      { type: 'p', text: 'Учитывайте высоту креста, грунт и условия кладбища, а также сроки установки памятника. До заказа уточните у нас размеры, стоимость, наличие и условия доставки. Освящение креста согласуйте со священником.' },
      { type: 'prices' },
      { type: 'link', pageId: 'cemetery-services', text: 'Услуги на кладбище' },
      { type: 'link', pageId: 'hand-cross', text: 'См. также: ручной деревянный крест' },
      { type: 'contact', text: 'Для выбора креста на могилу и согласования доставки свяжитесь с нами' },
    ],
  },
};
