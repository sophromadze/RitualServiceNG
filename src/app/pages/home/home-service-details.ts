import { MediaItem } from '../../data/halls';
import { pageById } from '../../data/site-structure';
import { Lang } from '../../shared/site';
import { HOME_SERVICE_GROUPS } from './home-service-groups';

interface CategoryDetail {
  id: string;
  pageId: string;
  images: string[];
  description: Record<Lang, string[]>;
}

// Primary service and coffins have dedicated layouts; these complete the six menu categories.
const DETAILS: CategoryDetail[] = [
  {
    id: 'transport', pageId: 'transportation',
    images: ['/images/katafalka2.jpeg', '/images/marshutka.webp'],
    description: {
      ka: ['გთავაზობთ გარდაცვლილის გადასვენებას კატაფალკით და სტუმრების ორგანიზებულ ტრანსპორტირებას თბილისსა და რეგიონებში. მარშრუტსა და დროს წინასწარ შევათანხმებთ, რათა დაკრძალვის დღეს გადაადგილება მოწესრიგებულად წარიმართოს.'],
      en: ['We provide hearse transport and organised guest transportation in Tbilisi and the regions. We agree the route and timing in advance to coordinate travel on the day of the funeral.'],
      ru: ['Предлагаем перевозку усопшего на катафалке и организованную перевозку гостей по Тбилиси и регионам. Маршрут и время согласовываются заранее, чтобы поездки в день похорон прошли организованно.'],
    },
  },
  {
    id: 'spaces', pageId: 'mourning-hall',
    images: ['/images/sapanashvide-darbazi-2.jpeg', '/images/sapanashvide-darbazi-4.jpeg'],
    description: {
      ka: [
        'საპანაშვიდე დარბაზები თბილისში, გლდანში, დიღომსა და ჯიქიაზე, ოჯახისა და სტუმრების მისაღებად მშვიდ და მოწესრიგებულ გარემოს გთავაზობთ. დარბაზები აღჭურვილია პანაშვიდისთვის საჭირო ინვენტარით, დასაჯდომი ადგილებითა და განათებით.',
        'ჩვენი გუნდი ზრუნავს სისუფთავესა და საორგანიზაციო საკითხებზე. დაკრძალვის შემდეგ სტუმრების მიღება შესაძლებელია საქელეხო დარბაზში. ლოკაციის შერჩევისა და წინასწარი დაჯავშნისთვის დაგვიკავშირდით.',
      ],
      en: [
        'Our mourning halls in Gldani, Digomi and Jikia offer a calm, orderly setting for family and guests. The halls have the furnishings, seating and lighting needed for a wake.',
        'Our team takes care of cleanliness and arrangements. A memorial reception hall is also available for receiving guests after the funeral. Contact us to choose a location and book in advance.',
      ],
      ru: [
        'Траурные залы в Глдани, Дигоми и на Джикия предлагают спокойную и ухоженную обстановку для родных и гостей. Залы оснащены инвентарем, местами для сидения и освещением для проведения панихиды.',
        'Наша команда заботится о чистоте и организации. После похорон гостей можно принять в зале для поминок. Свяжитесь с нами для выбора места и предварительного бронирования.',
      ],
    },
  },
  {
    id: 'cemetery', pageId: 'cemetery-services',
    images: ['/images/sasaflao.webp', '/images/saflavis-aqsesuarebi1.jpeg'],
    description: {
      ka: ['სასაფლაოს მომსახურება მოიცავს საფლავის ამოჭრას, ჩასასვენებელი ლიფტის მომსახურებას, საფლავის მოპირკეთებასა და საჭირო აქსესუარების შერჩევას. სამუშაოებს ვგეგმავთ ოჯახის სურვილებისა და სასაფლაოს პირობების გათვალისწინებით.'],
      en: ['Cemetery services include grave digging, a coffin lowering lift, grave cladding and accessories. We plan the work with the family’s wishes and the cemetery’s conditions in mind.'],
      ru: ['Услуги на кладбище включают копание могилы, использование лифта для опускания гроба, облицовку и подбор аксессуаров. Работы планируются с учетом пожеланий семьи и условий кладбища.'],
    },
  },
  {
    id: 'grave', pageId: 'grave-stones',
    images: ['/images/saflavis-qva1-cutout.png', '/images/litonis-warwerebi.webp'],
    description: {
      // TEMP-HIDDEN: sculptures - restore: ka: ['საფლავის მოსაწყობად გთავაზობთ საფლავის ქვებსა და მონტაჟს, ქვაზე ხატვას, წარწერებსა და ქანდაკებებს. დაგეხმარებით მასალისა და დიზაინის შერჩევაში, რათა მემორიალი ოჯახის სურვილებს შეესაბამებოდეს.'],
      ka: ['საფლავის მოსაწყობად გთავაზობთ საფლავის ქვებსა და მონტაჟს, ქვაზე ხატვასა და წარწერებს. დაგეხმარებით მასალისა და დიზაინის შერჩევაში, რათა მემორიალი ოჯახის სურვილებს შეესაბამებოდეს.'],
      // TEMP-HIDDEN: sculptures - restore: en: ['We offer gravestones and installation, stone portraits, inscriptions and sculptures. We help you choose materials and a design that reflect the family’s wishes.'],
      en: ['We offer gravestones and installation, stone portraits and inscriptions. We help you choose materials and a design that reflect the family’s wishes.'],
      // TEMP-HIDDEN: sculptures - restore: ru: ['Предлагаем надгробные камни с установкой, портреты на камне, надписи и скульптуры. Поможем подобрать материалы и оформление в соответствии с пожеланиями семьи.'],
      ru: ['Предлагаем надгробные камни с установкой, портреты на камне и надписи. Поможем подобрать материалы и оформление в соответствии с пожеланиями семьи.'],
    },
  },
];

export const HOME_SERVICE_DETAILS = DETAILS.map(detail => {
  const group = HOME_SERVICE_GROUPS.find(group => group.id === detail.id)!;
  // Transparent cutouts are contained (whole object visible), photos keep cover.
  const media: MediaItem[] = detail.images.map(src => ({
    type: 'image', src, ...(/-cutout\.png$/i.test(src) ? { fit: 'contain' as const } : {}),
  }));
  return { ...detail, title: group.title, services: group.services, page: pageById(detail.pageId), media };
});
