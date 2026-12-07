import { PageNode, pageById } from '../../data/site-structure';
import { Lang } from '../../shared/site';

interface HomeServiceGroup {
  id: string;
  title: Record<Lang, string>;
  images: string[];
  services: PageNode[];
}

function service(id: string, navLabel?: Record<Lang, string>): PageNode {
  const page = pageById(id);
  return navLabel ? { ...page, navLabel } : page;
}

// Expandable service categories for the home page.
export const HOME_SERVICE_GROUPS: HomeServiceGroup[] = [
  {
    id: 'primary',
    title: pageById('primary-ritual-service').navLabel,
    images: ['/images/balzamireba.webp', '/images/sudarebi.webp', '/images/kubo-macivrebi.webp'],
    services: [service('embalming-dressing'), service('shrouds'), service('refrigeration'), service('hand-cross')]
  },
  {
    id: 'coffins',
    title: { ...pageById('coffins').navLabel, ka: '("კუბო") სასახლეები' },
    images: ['/images/geo-coffin3.jpeg', '/images/ukr-coffins7.jpeg'],
    services: [service('coffins-georgian'), service('coffins-ukrainian')]
  },
  {
    id: 'transport',
    title: { ka: 'ტრანსპორტი', en: 'Transport', ru: 'Транспорт' },
    images: ['/images/katafalka2.jpeg', '/images/gadasveneba.webp', '/images/marshutka.webp'],
    services: [
      service('hearse', { ka: 'კატაფალკი', en: 'Hearse', ru: 'Катафалк' }),
      service('transportation'),
      service('microbus', { ka: 'სტუმრების ტრანსპორტირება', en: 'Guest Transportation', ru: 'Перевозка гостей' })
    ]
  },
  {
    id: 'spaces',
    title: { ka: 'სარიტუალო დარბაზები', en: 'Funeral and Memorial Halls', ru: 'Ритуальные залы' },
    images: ['/images/sapanashvide-darbazi-2.jpeg', '/images/sapanashvide-darbazi-4.jpeg', '/images/saqelexo-darbazi1.jpeg'],
    services: [
      service('mourning-hall', { ka: 'საპანაშვიდე დარბაზი', en: 'Mourning Hall', ru: 'Траурный зал' }),
      service('hall')
    ]
  },
  {
    id: 'cemetery',
    title: { ka: 'სასაფლაო', en: 'Cemetery', ru: 'Кладбище' },
    images: ['/images/sasaflao.webp', '/images/samarxis-gachra.webp', '/images/saflavis-aqsesuarebi1.jpeg'],
    services: [service('cemetery-decoration'), service('grave-preparation'), service('lifting-machine'), service('cemetery-accessories')]
  },
  {
    id: 'grave',
    title: { ka: 'საფლავი', en: 'Grave Memorials', ru: 'Оформление могилы' },
    images: ['/images/saflavis-qva1-cutout.png', '/images/litonis-warwerebi.webp', '/images/cross1-cutout.png'],
    services: [
      service('grave-stones'),
      service('metal-letters'),
      // service('sculptures'), // TEMP-HIDDEN: sculptures
      service('cemetery-cross')
    ]
  }
];
