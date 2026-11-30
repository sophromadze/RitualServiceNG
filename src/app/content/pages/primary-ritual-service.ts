import { LocalizedPage } from '../types';

/**
 * /services/primary-ritual-service (RESTRUCTURE.md §3.1).
 * Takes over the topics of three old pages (embalming-dressing, shrouds,
 * refrigeration): their search terms stay in title/meta/keywords and their
 * useful text lives in the "details" section at the bottom.
 * Hero: client infographic will be /images/primary-service/hero.webp - until
 * then balzamireba.webp.
 */
export const PRIMARY_RITUAL_SERVICE: LocalizedPage = {
  ka: {
    seo: {
      title: 'პირველადი სარიტუალო მომსახურება - ბალზამირება, მაცივარი, სუდარა | რიტუალ სერვისი',
      description: 'სასახლის მიტანა, სარიტუალო მაცივარი, ბალზამირება, ჩაცმა, გრიმი, სუდარა და ხის ჯვრები - ყველაფერი ერთი ზარით. 24/7.',
      keywords: 'პირველადი სარიტუალო მომსახურება, ბალზამირება, გრიმი, ჩაცმა, მიცვალებულის ჩაცმა, სუდარა, სუდარები, ზეწარი, სასახლე მაცივრები, სასახლე-მაცივარი, სარიტუალო მაცივარი, ხის ჯვარი, balzamireba, grimi, chacma, sudara, sudarebi, sasaxle macivrebi',
    },
    hero: {
      h1: 'პირველადი სარიტუალო მომსახურება - ყველა საჭირო სერვისი ერთ სივრცეში',
      image: '/images/balzamireba.webp',
      imageAlt: 'პირველადი სარიტუალო მომსახურება - სასახლე, მაცივარი, ბალზამირება, ჩაცმა, გრიმი, სუდარა, ხის ჯვარი',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ პირველადი სარიტუალო მომსახურების სრულ პაკეტს, რათა რთულ და ემოციურად მძიმე პერიოდში სხვადასხვა მომსახურების მოძიება და დამატებითი ორგანიზაციული საკითხების მოგვარება არ მოგიწიოთ.' },
      { type: 'p', text: 'ჩვენი გამოცდილი გუნდი უზრუნველყოფს ყველა აუცილებელი ნივთისა და მომსახურების დროულ მიწოდებას და ადგილზე ორგანიზებას.' },
      { type: 'h2', text: 'პირველადი მომსახურება მოიცავს' },
      {
        type: 'cards', items: [
          { title: 'სასახლის ადგილზე მიტანა', text: 'თქვენ მიერ შერჩეული სასახლის ტრანსპორტირება და ადგილზე მიწოდება.' },
          { title: 'სარიტუალო მაცივარი', text: 'საჭიროების შემთხვევაში მაცივრის ადგილზე მიტანა და მომსახურება.' },
          { title: 'ბალზამირება', text: 'საჭიროებისამებრ შესაბამისი პროცედურის ჩატარება.' },
          { title: 'გარდაცვლილის ჩაცმა და მოწესრიგება', text: 'სათანადო მომზადება და მოწესრიგების სრული მომსახურება.' },
          { title: 'გრიმი', text: 'გარდაცვლილის ვიზუალური მომზადება.' },
          { title: 'სუდარა და ზეწარი', text: 'პირველადი სარიტუალო მომსახურებისთვის აუცილებელი ნივთები.' },
          { title: 'ხის ჯვრები', text: 'სხვადასხვა ტიპის ხის ჯვრის შეთავაზება და ადგილზე მიწოდება.' },
        ],
      },
      { type: 'p', text: 'ჩვენი გუნდი ადგილზე მოაგვარებს ყველა ძირითად საკითხს - სასახლისა და მაცივრის მიწოდებიდან დაწყებული, გარდაცვლილის მომზადებითა და მოწესრიგებით დასრულებული.' },
      { type: 'highlight', text: 'ერთი ზარით მიიღებთ პირველადი სარიტუალო მომსახურებისთვის საჭირო ყველა ნივთსა და სერვისს - დაზოგავთ დროს და თავიდან აირიდებთ დამატებით საზრუნავს.' },
      { type: 'link', pageId: 'coffins', text: 'სასახლეები და ფასები' },
      {
        type: 'legacy', title: 'დეტალურად თითოეული მომსახურების შესახებ', items: [
          {
            title: 'ბალზამირება, გრიმი და ჩაცმა',
            image: '/images/balzamireba.webp',
            imageAlt: 'ბალზამირება, გრიმი, ჩაცმა',
            paragraphs: [
              'ბალზამირებას ჩვენი გუნდის წევრი ექიმი ატარებს. პროცედურა სხეულის ღირსეულ შენარჩუნებას უზრუნველყოფს, როცა დაკრძალვამდე მეტი დროა საჭირო.',
              'საჭიროების შემთხვევაში ვასრულებთ სახის მსუბუქ აღდგენას (გრიმს), მიცვალებულის ჩაცმასა და მოწესრიგებას. მძიმე წუთებში ყველა დეტალზე ვიზრუნებთ - მომსახურება ხელმისაწვდომია 24/7, მთელი საქართველოს მასშტაბით.',
            ],
          },
          {
            title: 'სუდარები',
            image: '/images/sudarebi.webp',
            imageAlt: 'სუდარები',
            paragraphs: [
              'გვაქვს სხვადასხვა ქსოვილის სუდარები: ბამბის სუდარები ბუნებრივი მასალისგან, სილკის (აბრეშუმის) სუდარები და ხელოვნური ქსოვილის გამძლე სუდარები, ასევე სპეციალური დიზაინის მოდელები.',
              'სუდარასა და ზეწარს პირველად მომსახურებასთან ერთად ადგილზე მოგაწვდით.',
            ],
          },
          {
            title: 'სასახლე-მაცივრები',
            image: '/images/kubo-macivrebi.webp',
            imageAlt: 'სასახლე მაცივრები',
            paragraphs: [
              'სასახლე-მაცივარი გარდაცვლილის ღირსეულად შენახვის საშუალებას იძლევა დაკრძალვამდე. გვაქვს კომბინირებული ფუნქციის სასახლე-მაცივრები, დიდი ტევადობის სტაციონარული მაცივრები და ტრანსპორტირებისთვის განკუთვნილი მობილური მაცივრები.',
              'მაცივარს ადგილზე მოგიტანთ და საჭირო დროის განმავლობაში მომსახურებას გაგიწევთ.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    seo: {
      title: 'Primary Funeral Service - Embalming, Refrigeration, Shroud | Ritual Service',
      description: 'Coffin delivery, funeral refrigerator, embalming, dressing, makeup, shroud and wooden crosses - everything with one call. 24/7.',
      keywords: 'primary funeral service, embalming, makeup, dressing of the deceased, shroud, shrouds, sheet, coffin refrigerator, funeral refrigerator, wooden cross, embalming Tbilisi, balzamireba, sudara',
    },
    hero: {
      h1: 'Primary Funeral Service - Everything You Need in One Place',
      image: '/images/balzamireba.webp',
      imageAlt: 'Primary funeral service - coffin, refrigerator, embalming, dressing, makeup, shroud, wooden cross',
    },
    blocks: [
      { type: 'p', text: 'We offer a complete primary funeral service package, so that during a difficult and emotionally painful time you do not have to search for different services or deal with additional arrangements.' },
      { type: 'p', text: 'Our experienced team makes sure that everything necessary is delivered on time and arranged on site.' },
      { type: 'h2', text: 'The primary service includes' },
      {
        type: 'cards', items: [
          { title: 'Coffin delivery', text: 'Transportation and on-site delivery of the coffin you have chosen.' },
          { title: 'Funeral refrigerator', text: 'Delivery and servicing of a refrigerator on site when needed.' },
          { title: 'Embalming', text: 'The appropriate procedure, carried out as required.' },
          { title: 'Dressing and preparation of the deceased', text: 'Proper preparation and complete care of the deceased.' },
          { title: 'Makeup', text: 'Cosmetic preparation of the deceased.' },
          { title: 'Shroud and sheet', text: 'The essential items for the primary funeral service.' },
          { title: 'Wooden crosses', text: 'A choice of wooden crosses, delivered on site.' },
        ],
      },
      { type: 'p', text: 'Our team takes care of all the main tasks on site - from delivering the coffin and the refrigerator to preparing and dressing the deceased.' },
      { type: 'highlight', text: 'With one call you receive every item and service needed for the primary funeral service - saving time and sparing you additional worries.' },
      { type: 'link', pageId: 'coffins', text: 'Coffins and prices' },
      {
        type: 'legacy', title: 'More about each service', items: [
          {
            title: 'Embalming, makeup and dressing',
            image: '/images/balzamireba.webp',
            imageAlt: 'Embalming, makeup, dressing',
            paragraphs: [
              'Embalming is performed by a doctor on our team. The procedure preserves the body with dignity when more time is needed before the funeral.',
              'When needed, we also carry out light facial restoration (makeup) and dress and prepare the deceased. In these difficult moments we take care of every detail - the service is available 24/7 throughout Georgia.',
            ],
          },
          {
            title: 'Shrouds',
            image: '/images/sudarebi.webp',
            imageAlt: 'Shrouds',
            paragraphs: [
              'We offer shrouds in different fabrics: cotton shrouds made of natural material, silk shrouds and durable synthetic shrouds, as well as specially designed models.',
              'The shroud and the sheet are delivered on site together with the primary service.',
            ],
          },
          {
            title: 'Coffin refrigerators',
            image: '/images/kubo-macivrebi.webp',
            imageAlt: 'Coffin refrigerators',
            paragraphs: [
              'A coffin refrigerator keeps the deceased with dignity until the funeral. We have coffin refrigerators with a combined function, large-capacity stationary refrigerators and mobile refrigerators for transportation.',
              'We deliver the refrigerator on site and service it for as long as needed.',
            ],
          },
        ],
      },
    ],
  },
  ru: {
    seo: {
      title: 'Первичные ритуальные услуги - бальзамирование, холодильник, саван | Ритуал Сервис',
      description: 'Доставка гроба, ритуальный холодильник, бальзамирование, одевание, грим, саван и деревянные кресты - всё одним звонком. 24/7.',
      keywords: 'первичные ритуальные услуги, бальзамирование, грим, одевание усопшего, саван, саваны, простыня, гроб-холодильник, ритуальный холодильник, деревянный крест, бальзамирование Тбилиси',
    },
    hero: {
      h1: 'Первичные ритуальные услуги - всё необходимое в одном месте',
      image: '/images/balzamireba.webp',
      imageAlt: 'Первичные ритуальные услуги - гроб, холодильник, бальзамирование, одевание, грим, саван, деревянный крест',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем полный пакет первичных ритуальных услуг, чтобы в трудный и эмоционально тяжелый период вам не пришлось искать разные услуги и решать дополнительные организационные вопросы.' },
      { type: 'p', text: 'Наша опытная команда обеспечивает своевременную доставку всего необходимого и организацию на месте.' },
      { type: 'h2', text: 'Первичное обслуживание включает' },
      {
        type: 'cards', items: [
          { title: 'Доставка гроба на место', text: 'Транспортировка и доставка выбранного вами гроба.' },
          { title: 'Ритуальный холодильник', text: 'При необходимости доставка холодильника на место и обслуживание.' },
          { title: 'Бальзамирование', text: 'Проведение необходимой процедуры по мере надобности.' },
          { title: 'Одевание и подготовка усопшего', text: 'Надлежащая подготовка и полный уход за усопшим.' },
          { title: 'Грим', text: 'Визуальная подготовка усопшего.' },
          { title: 'Саван и простыня', text: 'Предметы, необходимые для первичного ритуального обслуживания.' },
          { title: 'Деревянные кресты', text: 'Выбор деревянных крестов разных видов и доставка на место.' },
        ],
      },
      { type: 'p', text: 'Наша команда решит на месте все основные вопросы - от доставки гроба и холодильника до подготовки и одевания усопшего.' },
      { type: 'highlight', text: 'Одним звонком вы получаете все предметы и услуги, необходимые для первичного ритуального обслуживания, - экономите время и избавляетесь от лишних забот.' },
      { type: 'link', pageId: 'coffins', text: 'Гробы и цены' },
      {
        type: 'legacy', title: 'Подробнее о каждой услуге', items: [
          {
            title: 'Бальзамирование, грим и одевание',
            image: '/images/balzamireba.webp',
            imageAlt: 'Бальзамирование, грим, одевание',
            paragraphs: [
              'Бальзамирование проводит врач нашей команды. Процедура позволяет достойно сохранить тело, когда до похорон требуется больше времени.',
              'При необходимости мы выполняем легкое восстановление лица (грим), одевание и подготовку усопшего. В эти тяжелые минуты мы позаботимся о каждой детали - услуга доступна 24/7 по всей Грузии.',
            ],
          },
          {
            title: 'Саваны',
            image: '/images/sudarebi.webp',
            imageAlt: 'Саваны',
            paragraphs: [
              'У нас есть саваны из разных тканей: хлопковые саваны из натурального материала, шелковые саваны и прочные саваны из искусственной ткани, а также модели особого дизайна.',
              'Саван и простыню мы доставим на место вместе с первичным обслуживанием.',
            ],
          },
          {
            title: 'Гробы-холодильники',
            image: '/images/kubo-macivrebi.webp',
            imageAlt: 'Гробы-холодильники',
            paragraphs: [
              'Гроб-холодильник позволяет достойно сохранить тело усопшего до похорон. У нас есть гробы-холодильники с комбинированной функцией, стационарные холодильники большой вместимости и мобильные холодильники для транспортировки.',
              'Мы доставим холодильник на место и будем обслуживать его столько, сколько потребуется.',
            ],
          },
        ],
      },
    ],
  },
};
