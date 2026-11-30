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
      image: '/images/sasaflaos-aqsesuarebi.webp',
      imageAlt: 'სასაფლაოს აქსესუარები - სასანთლეები, საყვავილეები, ჯვრები',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ სასაფლაოს მოსაწყობად საჭირო სხვადასხვა აქსესუარს:' },
      { type: 'list', items: ['სასანთლეები', 'საყვავილეები', 'ჯვრები', 'ხელოვნური ყვავილები'] },
      { type: 'p', text: 'გვაქვს სხვადასხვა დიზაინისა და სტილის აქსესუარები, რომლებიც დაგეხმარებათ საფლავის ტერიტორიის მოწესრიგებასა და გაფორმებაში.' },
      {
        type: 'legacy', title: 'დეტალურად აქსესუარების შესახებ', items: [
          {
            title: 'მასალები და მიწოდება',
            paragraphs: [
              'ჯვრები გვაქვს მარმარილოსა და ხისგან, ტრადიციული და თანამედროვე ფორმებით; საყვავილე კონსტრუქციები - ლითონის, ქვის ან კერამიკის; სასანთლეები - მარტივი და ორნამენტული ვარიანტებით. ასევე გთავაზობთ მარმარილოს აქსესუარებს - ქვის ლარნაკებსა და ხსოვნის დაფებს.',
              'აქსესუარები დამზადებულია გამძლე მასალისგან, რომელიც ამინდსა და დროს უძლებს. ადგილზე მიტანა და მონტაჟი შესაძლებელია თბილისსა და რეგიონებში.',
            ],
          },
        ],
      },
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
      image: '/images/sasaflaos-aqsesuarebi.webp',
      imageAlt: 'Cemetery accessories - candle holders, flower vases, crosses',
    },
    blocks: [
      { type: 'p', text: 'We offer a range of accessories for arranging a grave:' },
      { type: 'list', items: ['Candle holders', 'Flower vases', 'Crosses', 'Artificial flowers'] },
      { type: 'p', text: 'We have accessories in different designs and styles that help you keep the grave site tidy and decorate it.' },
      {
        type: 'legacy', title: 'More about the accessories', items: [
          {
            title: 'Materials and delivery',
            paragraphs: [
              'Crosses are available in marble and wood, in traditional and modern shapes; flower stands in metal, stone or ceramic; candle holders in simple and ornamental versions. We also offer marble accessories - stone vases and memorial plaques.',
              'The accessories are made of durable materials that withstand weather and time. Delivery and installation are available in Tbilisi and the regions.',
            ],
          },
        ],
      },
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
      image: '/images/sasaflaos-aqsesuarebi.webp',
      imageAlt: 'Кладбищенские аксессуары - подсвечники, вазы, кресты',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем различные аксессуары для обустройства могилы:' },
      { type: 'list', items: ['Подсвечники', 'Вазы для цветов', 'Кресты', 'Искусственные цветы'] },
      { type: 'p', text: 'У нас есть аксессуары разного дизайна и стиля, которые помогут привести в порядок и украсить место захоронения.' },
      {
        type: 'legacy', title: 'Подробнее об аксессуарах', items: [
          {
            title: 'Материалы и доставка',
            paragraphs: [
              'Кресты - из мрамора и дерева, традиционных и современных форм; цветочные конструкции - металлические, каменные или керамические; подсвечники - простые и орнаментальные. Также предлагаем мраморные аксессуары - каменные вазы и памятные доски.',
              'Аксессуары изготовлены из прочных материалов, устойчивых к погоде и времени. Доставка и установка возможны по Тбилиси и регионам.',
            ],
          },
        ],
      },
    ],
  },
};
