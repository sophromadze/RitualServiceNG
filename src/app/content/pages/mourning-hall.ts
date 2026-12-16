import { LocalizedPage } from '../types';
import { HALLS_HERO } from '../../data/halls';

/**
 * /services/mourning-hall - "საპანაშვიდე დარბაზები" (plural) on three
 * branches (RESTRUCTURE.md §3.6). Branch blocks come from data/locations.ts,
 * Branch-specific photos/videos come from data/halls.ts; the shared gallery uses service-media.ts.
 * Main photos are selected in service-media.ts and HALLS_HERO.
 */
export const MOURNING_HALL: LocalizedPage = {
  ka: {
    seo: {
      title: 'საპანაშვიდე დარბაზები თბილისში - გლდანი, დიღომი, ჯიქია | რიტუალ სერვისი',
      description: 'სრულად აღჭურვილი საპანაშვიდე დარბაზები სამ ლოკაციაზე: გლდანი, დიღომი, ჯიქია. საპანაშვიდე დარბაზი {MIN_PRICE:mourning-hall} ₾-დან დღეში.',
      keywords: 'საპანაშვიდე დარბაზი, საპანაშვიდე დარბაზები, პანაშვიდი, საპანაშვიდე დარბაზი გლდანში, საპანაშვიდე დარბაზი დიღომში, საპანაშვიდე დარბაზი ჯიქიაზე, sapanashvide darbazi, sapanashvide',
    },
    hero: {
      h1: 'საპანაშვიდე დარბაზები - კომფორტული და სრულად აღჭურვილი დარბაზები',
      image: HALLS_HERO,
      imageAlt: 'საპანაშვიდე დარბაზი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ კეთილმოწყობილ საპანაშვიდე დარბაზებს თბილისში, სამ ლოკაციაზე: გლდანში, დიღომსა და ჯიქიაზე.' },
      { type: 'p', text: 'დარბაზები შექმნილია იმისთვის, რომ ოჯახმა პანაშვიდი მშვიდ, მოწესრიგებულ და სათანადოდ მოწყობილ გარემოში ჩაატაროს.' },
      { type: 'p', text: 'თითოეული დარბაზი აღჭურვილია პანაშვიდისთვის საჭირო ინვენტარითა და ტექნიკური საშუალებებით. ჩვენ ვზრუნავთ სისუფთავეზე, წესრიგსა და ყველა საჭირო პირობაზე, რომ ოჯახს დამატებითი საორგანიზაციო საკითხების მოგვარება არ დასჭირდეს.' },
      { type: 'h2', text: 'ჩვენი საპანაშვიდე დარბაზების უპირატესობები' },
      {
        type: 'list', items: [
          'სამი მოსახერხებელი ლოკაცია - გლდანი, დიღომი და ჯიქია',
          'კეთილმოწყობილი და მოწესრიგებული დარბაზები',
          'პანაშვიდისთვის საჭირო ინვენტარი და აღჭურვილობა',
          'სათანადო გარემო ოჯახის წევრებისა და სტუმრების მისაღებად',
          'ორგანიზებული მომსახურება და ყველა საჭირო პირობა',
        ],
      },
      { type: 'h2', text: 'დარბაზში მიცვალებულის დაკრძალვამდე შესაძლებელია:' },
      {
        type: 'list', items: [
          'დასვენება მშვიდ და მოწესრიგებულ გარემოში',
          'სტუმრების მიღება სითბოსა და სისუფთავეში',
          'ტრადიციული წესის დაცვით პანაშვიდის ჩატარება',
          'წყნარი ატმოსფერო და სრულად უზრუნველყოფილი ინფრასტრუქტურა (სკამები, განათება, ჰაერის ვენტილაცია)',
        ],
      },
      { type: 'prices' },
      { type: 'contact', text: 'დარბაზები მზად არის 24/7. ჩვენ ვიზრუნებთ დარბაზზე, სადაც ღირსეულად გამოემშვიდობებით საყვარელ ადამიანს. წინასწარ დაჯავშნა რეკომენდებულია - დაგვიკავშირდით ნომერზე' },
      { type: 'h2', text: 'ჩვენი ლოკაციები' },
      { type: 'locations' },
      { type: 'highlight', text: 'საპანაშვიდე დარბაზები სამ ლოკაციაზე - ყველა საჭირო პირობა ერთ დარბაზში.' },
    ],
  },
  en: {
    seo: {
      title: 'Mourning Halls in Tbilisi - Gldani, Digomi, Jikia | Ritual Service',
      description: 'Fully equipped mourning halls at three locations: Gldani, Digomi and Jikia. Mourning hall from {MIN_PRICE:mourning-hall} GEL per day.',
      keywords: 'mourning hall, mourning halls, funeral wake, memorial service hall, mourning hall Gldani, mourning hall Digomi, mourning hall Jikia, Tbilisi',
    },
    hero: {
      h1: 'Mourning Halls - Comfortable, Fully Equipped Halls',
      image: HALLS_HERO,
      imageAlt: 'Mourning hall',
    },
    blocks: [
      { type: 'p', text: 'We offer well-appointed mourning halls in Tbilisi at three locations: Gldani, Digomi and Jikia.' },
      { type: 'p', text: 'The halls are designed so that the family can hold the wake in a calm, orderly and properly arranged setting.' },
      { type: 'p', text: 'Every hall is equipped with the furnishings and technical equipment needed for the wake. We take care of cleanliness, order and every necessary condition, so that the family has no additional arrangements to make.' },
      { type: 'h2', text: 'Why choose our mourning halls' },
      {
        type: 'list', items: [
          'Three convenient locations - Gldani, Digomi and Jikia',
          'Well-appointed, well-kept halls',
          'The furnishings and equipment needed for the wake',
          'A fitting setting to receive family members and guests',
          'Organised service and every necessary condition',
        ],
      },
      { type: 'h2', text: 'Before the funeral, our halls make it possible to:' },
      {
        type: 'list', items: [
          'Rest in a peaceful and orderly environment',
          'Receive guests in warmth and cleanliness',
          'Conduct the memorial service according to traditional customs',
          'Quiet atmosphere and fully provided infrastructure (benches, lighting, air ventilation)',
        ],
      },
      { type: 'prices' },
      { type: 'contact', text: 'The halls are ready 24/7. We take care of the hall where you can say goodbye to your loved one with dignity. Advance booking is recommended - contact us at' },
      { type: 'h2', text: 'Our locations' },
      { type: 'locations' },
      { type: 'highlight', text: 'Mourning halls at three locations - everything you need in one place.' },
    ],
  },
  ru: {
    seo: {
      title: 'Траурные залы в Тбилиси - Глдани, Дигоми, Джикия | Ритуал Сервис',
      description: 'Полностью оборудованные траурные залы в трех местах: Глдани, Дигоми и Джикия. Траурный зал от {MIN_PRICE:mourning-hall} лари в сутки.',
      keywords: 'траурный зал, траурные залы, панихида, зал для панихиды, траурный зал Глдани, траурный зал Дигоми, траурный зал Джикия, Тбилиси',
    },
    hero: {
      h1: 'Траурные залы - комфортные и полностью оборудованные залы',
      image: HALLS_HERO,
      imageAlt: 'Траурный зал',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем благоустроенные траурные залы в Тбилиси в трех местах: в Глдани, Дигоми и на Джикия.' },
      { type: 'p', text: 'Залы созданы для того, чтобы семья могла провести панихиду в спокойной, упорядоченной и надлежащим образом обустроенной обстановке.' },
      { type: 'p', text: 'Каждый зал оснащен необходимым для панихиды инвентарем и техническими средствами. Мы заботимся о чистоте, порядке и всех необходимых условиях, чтобы семье не пришлось решать дополнительные организационные вопросы.' },
      { type: 'h2', text: 'Преимущества наших траурных залов' },
      {
        type: 'list', items: [
          'Три удобных места - Глдани, Дигоми и Джикия',
          'Благоустроенные и ухоженные залы',
          'Инвентарь и оборудование для панихиды',
          'Подходящая обстановка для приема родных и гостей',
          'Организованное обслуживание и все необходимые условия',
        ],
      },
      { type: 'h2', text: 'В наших залах перед захоронением возможно:' },
      {
        type: 'list', items: [
          'Отдых в спокойной и упорядоченной обстановке',
          'Прием гостей в тепле и чистоте',
          'Проведение панихиды с соблюдением традиционных обычаев',
          'Тихая атмосфера и полностью обеспеченная инфраструктура (скамейки, освещение, вентиляция воздуха)',
        ],
      },
      { type: 'prices' },
      { type: 'contact', text: 'Залы готовы 24/7. Мы заботимся о зале, где можно достойно попрощаться с любимым человеком. Рекомендуется предварительное бронирование - свяжитесь с нами по номеру' },
      { type: 'h2', text: 'Наши филиалы' },
      { type: 'locations' },
      { type: 'highlight', text: 'Траурные залы в трех местах - все необходимые условия в одном зале.' },
    ],
  },
};
