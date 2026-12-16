import { LocalizedPage } from '../types';

/**
 * /products/hand-cross - "ხელის ხის ჯვარი". Split from the former combined
 * /products/wooden-crosses page (2026-12-07). Menu + breadcrumb: primary
 * ritual service. Counterpart: /products/cemetery-cross.
 */
export const HAND_CROSS: LocalizedPage = {
  ka: {
    seo: {
      title: 'ხელის ხის ჯვარი - ჯვარი დაკრძალვისთვის | რიტუალ სერვისი',
      description: 'მცირე ზომის ხელის ხის ჯვარი - {PRICE:hand-cross} ₾. დაკრძალვის წესის დროს მას გარდაცვლილს ხელებთან ან სასახლეში ათავსებენ. ფოტო და დახმარება შერჩევაში.',
      keywords: 'ხელის ჯვარი, ხელის ხის ჯვარი, ხის ჯვარი, ჯვარი სასახლეში, ჯვარი დაკრძალვისთვის, xelis jvari, xis jvari',
    },
    hero: {
      h1: 'ხელის ხის ჯვარი',
      image: '/images/wood-hand-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'ხელის ხის ჯვარი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ მცირე ზომის ხელის ხის ჯვარს - პირველადი სარიტუალო მომსახურების ნაწილს, რომელიც დაკრძალვის წესის დროს გამოიყენება. ჯვარს ადგილზე მოგაწვდით.' },
      { type: 'h2', text: 'ხელის ჯვრის დანიშნულება' },
      { type: 'p', text: 'ხელის ჯვარი მცირე ზომისაა და სასაფლაოზე დასადგამი ჯვრისგან განსხვავებული დანიშნულება აქვს. ზოგ მართლმადიდებლურ ტრადიციაში ჯვარს გარდაცვლილს ხელებთან ან სასახლეში ათავსებენ. ფოტოზე ნაჩვენებია კომპაქტური ხის ჯვარი შეკრული შუა ნაწილით.' },
      { type: 'image', src: '/images/wood-hand-cross1.jpeg', alt: 'ხელის ხის ჯვარი' },
      { type: 'h2', text: 'როგორ შევარჩიოთ ხელის ჯვარი?' },
      { type: 'p', text: 'ხელის ჯვარი სასახლის ზომასა და ოჯახის სურვილს უნდა შეესაბამებოდეს. ზომა, ფასი და ხელმისაწვდომობა შეკვეთამდე ჩვენთან დააზუსტეთ. ჯვრის განთავსება და კურთხევა სასურველია მოძღვართან შეათანხმოთ.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'პირველადი სარიტუალო მომსახურება' },
      { type: 'link', pageId: 'cemetery-cross', text: 'ასევე იხილეთ: სასაფლაოს ხის ჯვარი' },
      { type: 'contact', text: 'ხელის ჯვრის შერჩევისა და მიწოდების შესახებ დაგვიკავშირდით ნომერზე' },
    ],
  },
  en: {
    seo: {
      title: 'Wooden Hand Cross - Cross for the Funeral | Ritual Service',
      description: 'A small wooden hand cross - {PRICE:hand-cross} GEL, placed by the hands of the deceased or inside the coffin during the funeral. Photo and help choosing.',
      keywords: 'hand cross, wooden hand cross, wooden cross, cross in the coffin, funeral cross, Tbilisi',
    },
    hero: {
      h1: 'Wooden Hand Cross',
      image: '/images/wood-hand-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'Wooden hand cross',
    },
    blocks: [
      { type: 'p', text: 'We offer a small wooden hand cross as part of the primary funeral service, used during the funeral rite. We deliver the cross on site.' },
      { type: 'h2', text: 'What a hand cross is for' },
      { type: 'p', text: 'A hand cross is smaller and serves a different purpose from a grave cross. In some Orthodox traditions, a cross is placed by the hands of the deceased or inside the coffin. The photo shows a compact wooden cross with a bound centre.' },
      { type: 'image', src: '/images/wood-hand-cross1.jpeg', alt: 'Wooden hand cross' },
      { type: 'h2', text: 'Choosing a hand cross' },
      { type: 'p', text: 'The hand cross should suit the coffin and the family\'s wishes. Please confirm size, price and availability with us before ordering. Discuss placement and blessing of the cross with your priest.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Primary funeral service' },
      { type: 'link', pageId: 'cemetery-cross', text: 'See also: wooden grave cross' },
      { type: 'contact', text: 'Contact us for help choosing a hand cross and arranging delivery' },
    ],
  },
  ru: {
    seo: {
      title: 'Ручной деревянный крест - крест для похорон | Ритуал Сервис',
      description: 'Небольшой ручной деревянный крест - {PRICE:hand-cross} лари. Во время похорон его располагают у рук усопшего или в гробу. Фото и помощь в выборе.',
      keywords: 'ручной крест, ручной деревянный крест, деревянный крест, крест в гроб, крест для похорон, Тбилиси',
    },
    hero: {
      h1: 'Ручной деревянный крест',
      image: '/images/wood-hand-cross1.jpeg',
      fit: 'contain', // tall single product photo: uncropped
      imageAlt: 'Ручной деревянный крест',
    },
    blocks: [
      { type: 'p', text: 'Предлагаем небольшой ручной деревянный крест - часть первичных ритуальных услуг, который используется во время чина погребения. Доставляем крест на место.' },
      { type: 'h2', text: 'Назначение ручного креста' },
      { type: 'p', text: 'Ручной крест меньше по размеру и отличается по назначению от надмогильного. В некоторых православных традициях крест располагают у рук усопшего или в гробу. На фотографии показан небольшой деревянный крест с перевязанной серединой.' },
      { type: 'image', src: '/images/wood-hand-cross1.jpeg', alt: 'Ручной деревянный крест' },
      { type: 'h2', text: 'Как выбрать ручной крест' },
      { type: 'p', text: 'Ручной крест должен соответствовать гробу и пожеланиям семьи. До заказа уточните у нас размер, стоимость и наличие. Расположение креста и освящение согласуйте со священником.' },
      { type: 'prices' },
      { type: 'link', pageId: 'primary-ritual-service', text: 'Первичные ритуальные услуги' },
      { type: 'link', pageId: 'cemetery-cross', text: 'См. также: деревянный крест на могилу' },
      { type: 'contact', text: 'Для выбора ручного креста и согласования доставки свяжитесь с нами' },
    ],
  },
};
