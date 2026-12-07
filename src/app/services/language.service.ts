import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PlatformLocation } from '@angular/common';
import { PHONE_DISPLAY, YEARS_EXPERIENCE, ruYears, parseUrl } from '../shared/site';
import { fill } from '../content/placeholders';
import { Lang } from '../data/site-config';

const Y = YEARS_EXPERIENCE;
const RU_Y = `${YEARS_EXPERIENCE} ${ruYears(YEARS_EXPERIENCE)}`;

export interface Translation {
  [key: string]: string | Translation;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<string>('ka');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private translations: { [lang: string]: Translation } = {
    ka: {
      // ---- Restructure 2026-11 (UI strings) ----
      'common.and': 'და',

      // ---- Restructure 2026-11 (UI strings) ----
      'home.coffins_title': 'სასახლეები[[ - {FROM_PRICE} ლარიდან]]',
      'home.coffins_text': 'ქართული და უკრაინული წარმოების სასახლეები - ხელმისაწვდომი ფასის მოდელებიდან პრემიუმ კოლექციამდე. სასახლის ადგილზე მიტანა შესაძლებელია თბილისსა და რეგიონებში.',
      'home.georgian_coffins': 'ქართული სასახლეები',
      'home.ukrainian_coffins': 'უკრაინული სასახლეები',
      'home.halls_title': 'საპანაშვიდე დარბაზები სამ ლოკაციაზე',
      'home.halls_text': 'კეთილმოწყობილი და სრულად აღჭურვილი საპანაშვიდე დარბაზები თბილისში - გლდანში, დიღომსა და ჯიქიაზე.',
      'home.hall_more': 'დარბაზის ნახვა',
      'home.cemetery_text': 'საფლავის მოპირკეთება, საფლავის ქვები, წარწერები და სხვა სამუშაოები - თქვენი სურვილისა და ინდივიდუალური დიზაინის გათვალისწინებით.',
      'home.all_services': 'ყველა სერვისი',
      'home.all_cemetery': 'სასაფლაოს ყველა მომსახურება',

      // ---- Restructure 2026-11 (UI strings) ----
      'media.photo_soon': 'ფოტო მალე დაემატება',
      'gallery.open': 'ფოტოს გადიდება',
      'gallery.close': 'დახურვა',
      'gallery.prev': 'წინა',
      'gallery.next': 'შემდეგი',
      'gallery.play': 'ვიდეოს ნახვა',
      'catalog.open': 'კატალოგის ნახვა',
      'catalog.close': 'დახურვა',
      'catalog.filter_label': 'მასალა',
      'catalog.filter_all': 'ყველა',
      'catalog.sort_label': 'დალაგება',
      'catalog.sort_order': 'რიგით',
      'catalog.sort_price_asc': 'ფასი ↑',
      'catalog.sort_price_desc': 'ფასი ↓',
      'catalog.model': 'მოდელი №{{n}}',
      'catalog.name': 'დასახელება',
      'catalog.price': 'ფასი',
      'catalog.prices_contact': 'ფასის დასაზუსტებლად დაგვიკავშირდით.',
      'catalog.gallery_georgian': 'ქართული სასახლეების ფოტოგალერეა',
      'catalog.gallery_ukrainian': 'უკრაინული სასახლეების ფოტოგალერეა',
      'catalog.gallery_note': 'ფოტოგალერეა ფასების ჩამონათვალისგან დამოუკიდებელია. კონკრეტული სასახლისა და მისი ფასის დასაზუსტებლად დაგვიკავშირდით.',
      'catalog.price_tbc': 'ფასი დაზუსტდება',
      'catalog.coming_soon': 'ფასები და მოდელები მალე დაემატება',
      'catalog.call_for_price': 'ფასის გასაგებად დაგვირეკეთ: {PHONE}',
      'halls.directions': 'გზის მითითება',
      'halls.all_locations': 'ყველა ფილიალი რუკაზე',
      'halls.card_subtitle': 'საპანაშვიდე დარბაზი',
      'related.services': 'სხვა სერვისები',
      'related.cemetery': 'სასაფლაოს სხვა მომსახურება',


      // Service detail pages - shared "why us" / contact block
      'services.why_choose_us': 'რატომ რიტუალ სერვისი?',
      'services.experience_20_years': `${Y}-წლიანი გამოცდილება სარიტუალო მომსახურებაში`,
      'services.service_24_7': 'ვმუშაობთ 24/7, დღე-ღამის ნებისმიერ დროს',
      'services.professional_team': 'გამოცდილი, პროფესიონალი გუნდი',
      'services.individual_approach': 'ინდივიდუალური მიდგომა ყველა ოჯახის მიმართ',
      'services.contact_info': 'ჩვენი ფილიალები თბილისში',
      // Header & Navigation
      'nav.home': 'დამკრძალავი ბიურო - მთავარი',
      'nav.home_short': 'მთავარი',
      'nav.submenu': 'ქვემენიუ',
      'header.company_name': 'რიტუალ სერვისი',
      'nav.about': 'ჩვენს შესახებ',
      
      // Breadcrumb translations for URL segments
      

      // Home Page Keywords and Content
      'home.subtitle': 'გთავაზობთ სარიტუალო მომსახურებას 24 საათის განმავლობაში',
      'home.funeral_home': 'დამკრძალავი ბიურო',
      'home.ritual_house': 'სარიტუალო სახლი',
      'home.funeral_bureau_tbilisi': 'დამკრძალავი ბიურო თბილისში',
      'home.funeral_bureau_services': 'დამკრძალავი ბიურო მომსახურება',
      'home.funeral_bureau': 'დამკრძალავი ბიურო',

      // Services with SEO Keywords - 14 Service Cards

      // Products with Keywords
      

      
      'header.phone': `${PHONE_DISPLAY}`,
      // Common SEO Terms
      'seo.funeral_services': 'დაკრძალვის სერვისები',
      'seo.burial_services': 'დასაფლავების მომსახურება',
      'seo.memorial_ceremonies': 'სამგლოვიარო ცერემონიები',

      // Services Description
      'services.description': 'ჩვენ გთავაზობთ სრულ სარიტუალო მომსახურებას - ერთი სივრციდან ყველაფერს, რაც საჭიროა ღირსეული და მოწესრიგებული ცერემონიისთვის. ჩვენი მიზანია, რთულ სიტუაციაში თქვენი გვერდში დგომა და საჭიროებების გათვალისწინება.',

      // Contact & Location
      'contact.24_7_service': '24/7 მომსახურება',
      'locations.tbilisi_branches': 'თბილისის ფილიალები',
      'ritual_offer': '"რიტუალ სერვისი" გთავაზობთ უფასო პირველ კონსულტაციას, რის შემდეგაც, სურვილის შემთხვევაში, ჩვენი სარიტუალო აგენტი ადგილზე მობრძანდება თქვენთან.',
      'locations.title': 'დამკრძალავი ბიურო',

      // About & Experience
      'about.20_years_experience': `${Y}-წლიანი გამოცდილება`,

      // Call to Actions
      'common.learn_more': 'გაიგე მეტი',
      'coffins.tab_all': 'ყველა სასახლე',
      'coffins.tab_georgian': 'ქართული',
      'coffins.tab_ukrainian': 'უკრაინული',
      'common.call': 'დარეკვა',
      'common.scroll_to_top': 'ზევით ასვლა',

      // Footer
      'footer.quick_links': 'სწრაფი ლინკები',
      'footer.branches_tbilisi': 'ფილიალები თბილისში',
      'footer.24_7_service': '24/7 მომსახურება',
      'footer.copyright_text': 'სარიტუალო სახლი - რიტუალ სერვისი - დამკრძალავი ბიურო',
      
      'funeral_planning.cta_description': 'მაშინ როდესაც ადამიანი დგას ცხოვრების ყველაზე რთული მომენტში, მნიშვნელოვანია მის გვერდით იყოს სანდო, პასუხისმგებლიანი და გულისხმიერი გუნდი. სწორედ ასეთები ვართ ჩვენ.',

      // Why Choose Us Section
      'why_choose.subtitle': 'პროფესიონალური გუნდი',
      'why_choose.experience': `${Y}-წლიანი გამოცდილება`,
      'why_choose.quality': 'ხარისხიანი მომსახურება',
      'why_choose.individual_approach': 'ინდივიდუალური მიდგომა',
      'why_choose.agent_visit': 'აგენტის მოწვევა',

      // About Page
      'about.hero.title_new': 'ჩვენს შესახებ',
      
      'about.what_offer.title_new': 'რას გთავაზობთ',
      'about.what_offer.description_new': 'გთავაზობთ ყოვლისმომცველ რიტუალურ მომსახურებას, რომელიც მოიცავს ტრადიციულ დაკრძალვის ცერემონიებს, ტრანსპორტირებას, მემორიალურ მომსახურებებს და რელიგიურ რიტუალებს.',
      'about.what_offer.image_alt': 'ჩვენი ყოვლისმომცველი სერვისები',
      'about.what_offer.services.traditional': 'ტრადიციული სარიტუალო მომსახურება',
      'about.what_offer.services.transportation': 'გადასვენების სერვისები',
      'about.what_offer.services.memorial': 'მემორიალური ცერემონიები',
      'about.what_offer.services.religious': 'რელიგიური სერვისები',
      
      'about.our_goal.title': 'ჩვენი მიზანი',
      'about.our_goal.description1': 'ჩვენი მთავარი მიზანია ოჯახებს თანაგრძნობით, პროფესიონალური და კულტურულად მგრძნობიარე სარიტუალო მომსახურების მიწოდება მათი საჭიროების დროს. ჩვენ გვჯერა, რომ ყველა ცხოვრება იმსახურებს აღსანიშნავს და ყველა ოჯახი იმსახურებს მხარდაჭერას გლოვის პროცესში.',
      'about.our_goal.description2': 'ჩვენ ვცდილობთ ვიყოთ მეტი, ვიდრე უბრალოდ მომსახურების მიმწოდებელი - ჩვენ ვმიზნავთ ვიყოთ სანდო პარტნიორი ოჯახების დახმარებაში ცხოვრების ერთ-ერთი ყველაზე რთული მომენტის გადალახვაში. ჩვენი ვალდებულება ხარისხის, დეტალებზე ყურადღების და ნამდვილი ზრუნვის მიმართ ყველა ოჯახის მიმართ, რომელსაც ვემსახურებით, ყველაფერს მართავს.',
      'about.our_goal.image_alt': 'ჩვენი ვალდებულება ხარისხის მიმართ',
      'about.our_goal.values.compassion.title': 'თანაგრძნობა',
      'about.our_goal.values.compassion.description': 'ყველა ოჯახთან ემპათიით და გაგებით ვექცევით',
      'about.our_goal.values.excellence.title': 'ხარისხი',
      'about.our_goal.values.excellence.description': 'ყველა ჩვენს სერვისში უმაღლესი სტანდარტების შენარჩუნება',
      'about.our_goal.values.respect.title': 'პატივისცემა',
      'about.our_goal.values.respect.description': 'მრავალფეროვანი ტრადიციების და პირადი სურვილების პატივისცემა',

      // Ritual Service Description Section
      'ritual_service.title': 'სარიტუალო სერვისი',
      'ritual_service.description': 'გთავაზობთ სამგლოვიარო ცერემონიის ორგანიზებას და სარიტუალო მომსახურების სრულ კომპლექსს. რთულ მომენტებში თქვენ გვერდით ვიქნებით და ყველა სარიტუალო დეტალზე ვიზრუნებთ, რათა თქვენი საზრუნავი შევამციროთ. ჩვენთან დაკავშირება შეგიძლიათ ნებისმიერ დროს - 24/7, კვირის ნებისმიერ დღეს. სარიტუალო მომსახურების შესახებ პირველადი კონსულტაცია სრულიად უფასოა, ხოლო საჭიროების შემთხვევაში, ჩვენი სარიტუალო აგენტი ადგილზე მოვა და დაგეხმარებათ ყველა საკითხის მოგვარებაში. ჩვენთვის მთავარია თანაგრძნობა, სწრაფი რეაგირება, პროფესიონალიზმი და ინდივიდუალური მიდგომა თითოეული დამკვეთის მიმართ. ჩვენ გთავაზობთ უმაღლესი ხარისხის მომსახურებას, ხოლო ფასები მორგებულია თქვენს საჭიროებებსა და შესაძლებლობებს.',
      'ritual_service.view_services': 'იხილეთ ჩვენი სერვისები',

      // Why Choose Ritual Service Section
      'why_choose_ritual.title': 'რატომ უნდა აირჩიოთ Ritual Service?',
      'why_choose_ritual.subtitle': 'ჩვენი სარიტუალო მომსახურება გამოირჩევა პროფესიონალიზმით, ყურადღებითა და ინდივიდუალური მიდგომით. ვზრუნავთ ყველა დეტალზე, რათა თქვენ სიმშვიდე შეინარჩუნოთ რთულ დროს. მაღალი ხარისხი, ოპერატიულობა და თანაგრძნობა ჩვენი მთავარი პრინციპებია.',
      'why_choose_ritual.full_service.title': 'სრულ სერვისზე პასუხისმგებლობა',
      'why_choose_ritual.full_service.desc': 'ჩვენ არ გიტოვებთ არაფერს გასარკვევად - ყველაფერზე ვზრუნავთ: ცერემონიიდან დაწყებული, ტრანსპორტირებით, დარბაზით და სასაფლაოს აქსესუარებით დამთავრებული',
      'why_choose_ritual.peaceful_environment.title': 'მშვიდი გარემო და პროფესიონალიზმი',
      'why_choose_ritual.peaceful_environment.desc': 'ჩვენი დარბაზები შექმნილია იმისთვის, რომ ოჯახმა შეძლოს ღირსეულად, მშვიდად და სიწყნარეში გამოეთხოვოს საყვარელ ადამიანს.',
      'why_choose_ritual.compassion_support.title': 'თანაგრძნობა და მხარდაჭერა',
      'why_choose_ritual.compassion_support.desc': 'ჩვენ არ ვართ მხოლოდ სერვისის მიმწოდებლები - ვართ ადამიანები, რომლებიც თქვენს გვერდით დგანან. ჩვენ გვესმის თქვენი ტკივილი და პატივისცემით ვეკიდებით თითოეულ დეტალს.',
      'why_choose_ritual.experience_trust.title': 'გამოცდილება და ნდობა',
      'why_choose_ritual.experience_trust.desc': 'მრავალი ოჯახი უკვე გვენდო და ჩვენ დავამტკიცეთ, რომ შესაძლებელია ცერემონიის გამართვა ღირსეულად, მოკრძალებულად და ყოველგვარი ზედმეტი ხარჯის გარეშე. ჩვენთან ყველაფერი წარიმართება მშვიდად, მოწესრიგებულად და ადამიანურად. თქვენზე ზრუნვა - ჩვენი მთავარი პასუხისმგებლობაა.',
      'why_choose_ritual.years_experience.title': `${Y}-წლიანი გამოცდილება`,
      'why_choose_ritual.years_experience.desc': 'ჩვენი გამოცდილება გვაძლევს საშუალებას ვუზრუნველყოთ ღირსეული და პროფესიონალური სარიტუალო მოსმახურება.',
      'why_choose_ritual.support_24_7.title': '24/7 მხარდაჭერა',
      'why_choose_ritual.support_24_7.desc': 'ჩვენი გუნდი მზად არის დაგეხმაროთ ნებისმიერ დროს და დღეს, უზრუნველყოს სრაფი მომსახურება.',

      // What Makes Us Different Section
      'what_makes_us.title': 'რა გვხდის ჩვენ გამორჩეულს',
      'what_makes_us.professionalism.title': 'პროფესიონალიზმი და გამოცდილება',
      'what_makes_us.professionalism.desc': `მრავალწლიანი გამოცდილება და ნდობა - დამკრძალავი ბიურო "Ritual service" ${Y} წელია ფუნქციონირებს, შესაბამისად გამოცდილება გვაძლევს საშუალებას შევინარჩუნოთ ორგანიზებულობა. ჩვენი მიზანია, ადამიანებს დავეხმაროთ ცხოვრების ყველაზე რთულ მომენტში - მშვიდად, ღირსეულად ჩაატარონ სარიტუალო პროცესი.`,
      'what_makes_us.trust.title': 'სანდო და გამჭირვალე მომსახურება',
      'what_makes_us.trust.desc': 'ჩვენ მზად ვართ 24 საათის განმავლობაში, კვირაში 7 დღე, რათა დაგეხმაროთ ყველა თქვენი სერვისის მოწყობაში და სპეციალიზირდეთ მემორიალური სერვისების მიწოდებაში ცხოვრების ყველა ფენის ადამიანებისთვის.',
      'what_makes_us.care.title': 'თანაგრძნობა, განსაკუთრებული ზრუნვა',
      'what_makes_us.care.desc': 'Ritual Service-ის პერსონალი მზად არის დაეხმაროს ადამიანებს ამ რთულ პერიოდში ცერემონიის ყველა დეტალის გატარებით. ასევე ზრუნავს თქვენი ოჯახისა და საყვარელი ადამიანისთვის მნიშვნელოვანი და დასამახსოვრებელი სერვისის შექმნაზე.',
      
      // Products Page Specific Translations
      
      // Product Keywords for Related Products
      
      // Product Categories
      
      
      
      
      // Product Features
      
      
      
      
      // Contact CTA
      
      // Services Page

      'services.seo_conclusion': 'რიტუალ სერვისი უზრუნველყოფს ღირსეულ სამგლოვიარო ცერემონიებს (samgloviaro cerimoniis) და კომპლექსურ დასაფლავების მომსახურებას (dasaflaveba momsaxureba). ჩვენი კომპანია - თქვენი დანდობილი პარტნერი რთულ დროს.',
      
      // Service Features
      
      // Product Hero Keywords
      
      // Shrouds Product Detail Translations
      
      // Coffins Product Detail Translations
      
      // Other Product SEO Headers
      
      // Related Products
      
      // Other Product SEO Keywords
      
      // Refrigeration Types Section
      
      // Cemetery Accessories Product Detail Translations
      
      // Coffin Types Section
      
      // Service Categories
      
      // Service Details Section
      
      // Service Plan List
      
      // Detailed Service Descriptions
      
      
      
      
      
      
      
      
      
      
      

      // Individual Services Section

      // Individual Service Titles and Descriptions










      
      // New service translations for breadcrumb
    },

    en: {
      // ---- Restructure 2026-11 (UI strings) ----
      'common.and': 'and',

      // ---- Restructure 2026-11 (UI strings) ----
      'home.coffins_title': 'Coffins[[ - from {FROM_PRICE} GEL]]',
      'home.coffins_text': 'Georgian and Ukrainian made coffins - from affordable models to a premium collection. Delivery is available in Tbilisi and the regions.',
      'home.georgian_coffins': 'Georgian coffins',
      'home.ukrainian_coffins': 'Ukrainian coffins',
      'home.halls_title': 'Mourning halls at three locations',
      'home.halls_text': 'Well-appointed, fully equipped mourning halls in Tbilisi - in Gldani, Digomi and Jikia.',
      'home.hall_more': 'View the hall',
      'home.cemetery_text': 'Grave cladding, gravestones, inscriptions and other work - according to your wishes and an individual design.',
      'home.all_services': 'All services',
      'home.all_cemetery': 'All cemetery services',

      // ---- Restructure 2026-11 (UI strings) ----
      'media.photo_soon': 'Photo coming soon',
      'gallery.open': 'Enlarge photo',
      'gallery.close': 'Close',
      'gallery.prev': 'Previous',
      'gallery.next': 'Next',
      'gallery.play': 'Play video',
      'catalog.open': 'View catalog',
      'catalog.close': 'Close',
      'catalog.filter_label': 'Material',
      'catalog.filter_all': 'All',
      'catalog.sort_label': 'Sort',
      'catalog.sort_order': 'Default order',
      'catalog.sort_price_asc': 'Price ↑',
      'catalog.sort_price_desc': 'Price ↓',
      'catalog.model': 'Model No. {{n}}',
      'catalog.name': 'Name',
      'catalog.price': 'Price',
      'catalog.prices_contact': 'Please contact us to confirm prices.',
      'catalog.gallery_georgian': 'Georgian Coffin Photo Gallery',
      'catalog.gallery_ukrainian': 'Ukrainian Coffin Photo Gallery',
      'catalog.gallery_note': 'The photo gallery is separate from the price list. Please contact us to confirm a particular coffin and its price.',
      'catalog.price_tbc': 'Price to be confirmed',
      'catalog.coming_soon': 'Models and prices coming soon',
      'catalog.call_for_price': 'For prices, please call us: {PHONE}',
      'halls.directions': 'Get directions',
      'halls.all_locations': 'All locations on the map',
      'halls.card_subtitle': 'Mourning hall',
      'related.services': 'Other services',
      'related.cemetery': 'Other cemetery services',


      // Service detail pages - shared "why us" / contact block
      'services.why_choose_us': 'Why Ritual Service?',
      'services.experience_20_years': `${Y} years of experience in funeral services`,
      'services.service_24_7': 'Available 24/7, day and night',
      'services.professional_team': 'An experienced, professional team',
      'services.individual_approach': 'A personal approach to every family',
      'services.contact_info': 'Our branches in Tbilisi',
      // Header & Navigation
      'nav.home': 'Funeral Home - Home',
      'nav.home_short': 'Home',
      'nav.submenu': 'Submenu',
      'header.company_name': 'Ritual Service',
      'nav.about': 'About Us',
      
      // Breadcrumb translations for URL segments
      

      // Home Page
      'home.subtitle': 'We offer ritual services 24 hours a day',
      'home.funeral_home': 'Funeral Home',
      'home.ritual_house': 'Funeral Services House',
      'home.funeral_bureau_tbilisi': 'Funeral Bureau in Tbilisi',
      'home.funeral_bureau_services': 'Funeral Bureau Services',
      'home.funeral_bureau': 'Funeral Bureau',

      // Services - 14 Service Cards

      // Products
      'header.phone': `${PHONE_DISPLAY}`,
      // Common SEO Terms
      'seo.funeral_services': 'Funeral Services',
      'seo.burial_services': 'Burial Services',
      'seo.memorial_ceremonies': 'Memorial Ceremonies',

      // Services Description
      'services.description': 'We offer complete ritual services - everything needed for a dignified and organized ceremony from one place. Our goal is to stand by your side in difficult situations and consider your needs.',

      // Contact & Location
      'contact.24_7_service': '24/7 Service',
      'locations.tbilisi_branches': 'Tbilisi Branches',
      'ritual_offer': '"Ritual Service" offers free initial consultation, after which, if desired, our ritual agent will visit you on site.',
      'locations.title': 'Funeral Home',

      // About & Experience
      'about.20_years_experience': `${Y} Years of Experience`,

      // Call to Actions
      'common.learn_more': 'Learn More',
      'coffins.tab_all': 'All coffins',
      'coffins.tab_georgian': 'Georgian',
      'coffins.tab_ukrainian': 'Ukrainian',
      'common.call': 'Call',
      'common.scroll_to_top': 'Scroll to Top',

      // Footer
      'footer.quick_links': 'Quick Links',
      'footer.branches_tbilisi': 'Tbilisi Branches',
      'footer.24_7_service': '24/7 Service',
      'footer.copyright_text': 'Funeral Home - Ritual Service - Funeral Bureau',

      'funeral_planning.cta_description': 'When a person is going through life\'s most difficult moment, it is important to have a reliable, responsible, and caring team by their side. That is exactly what we are.',

      // Why Choose Us Section
      'why_choose.subtitle': 'Professional Team',
      'why_choose.experience': `${Y} Years of Experience`,
      'why_choose.quality': 'Quality Service',
      'why_choose.individual_approach': 'Individual Approach',
      'why_choose.agent_visit': 'Agent Visit',

      // About Page
      'about.hero.title_new': 'About Us',
      
      'about.what_offer.title_new': 'What We Offer',
      'about.what_offer.description_new': 'We offer comprehensive ritual services that include traditional funeral ceremonies, transportation, memorial services, and religious rituals.',
      'about.what_offer.image_alt': 'Our comprehensive services',
      'about.what_offer.services.traditional': 'Traditional Funeral Services',
      'about.what_offer.services.transportation': 'Transportation Services',
      'about.what_offer.services.memorial': 'Memorial Ceremonies',
      'about.what_offer.services.religious': 'Religious Services',
      
      'about.our_goal.title': 'Our Goal',
      'about.our_goal.description1': 'Our primary goal is to provide families with compassionate, professional, and culturally sensitive funeral services during their time of need. We believe that every life deserves to be celebrated and every family deserves support during the grieving process.',
      'about.our_goal.description2': 'We strive to be more than just a service provider - we aim to be a trusted partner in helping families navigate one of life\'s most challenging moments. Our commitment to excellence, attention to detail, and genuine care for every family we serve drives everything we do.',
      'about.our_goal.image_alt': 'Our commitment to excellence',
      'about.our_goal.values.compassion.title': 'Compassion',
      'about.our_goal.values.compassion.description': 'Treating every family with empathy and understanding',
      'about.our_goal.values.excellence.title': 'Excellence',
      'about.our_goal.values.excellence.description': 'Maintaining the highest standards in all our services',
      'about.our_goal.values.respect.title': 'Respect',
      'about.our_goal.values.respect.description': 'Honoring diverse traditions and personal wishes',

      // Ritual Service Description Section
      'ritual_service.title': 'Ritual Service',
      'ritual_service.description': 'We offer comprehensive funeral ceremony organization and complete ritual services. In difficult times, we will be by your side and take care of every ritual detail to reduce your worries. You can contact us at any time - 24/7, any day of the week. Initial consultation about ritual services is completely free, and if needed, our ritual agent will come to your location and help you resolve all issues. For us, the main priorities are compassion, quick response, professionalism, and individual approach to each client. We offer the highest quality service, while prices are tailored to your needs and capabilities.',
      'ritual_service.view_services': 'View Our Services',

      // Why Choose Ritual Service Section
      'why_choose_ritual.title': 'Why Choose Ritual Service?',
      'why_choose_ritual.subtitle': 'Our ritual service stands out for its professionalism, attention, and individual approach. We take care of every detail so that you can maintain peace during difficult times. High quality, efficiency, and compassion are our main principles.',
      'why_choose_ritual.full_service.title': 'Full Service Responsibility',
      'why_choose_ritual.full_service.desc': 'We leave nothing for you to figure out - we take care of everything: from the ceremony, transportation, hall, and cemetery accessories.',
      'why_choose_ritual.peaceful_environment.title': 'Peaceful Environment and Professionalism',
      'why_choose_ritual.peaceful_environment.desc': 'Our halls are designed so that families can bid farewell to their loved ones with dignity, peace, and tranquility.',
      'why_choose_ritual.compassion_support.title': 'Compassion and Support',
      'why_choose_ritual.compassion_support.desc': 'We are not just service providers - we are people who stand by your side. We understand your pain and treat every detail with respect.',
      'why_choose_ritual.experience_trust.title': 'Experience and Trust',
      'why_choose_ritual.experience_trust.desc': 'Many families already trust us and we have proven that it is possible to conduct ceremonies with dignity, modesty, and without any unnecessary expenses. Everything with us will proceed peacefully, orderly, and humanely. Taking care of you is our main responsibility.',
      'why_choose_ritual.years_experience.title': `${Y} Years of Experience`,
      'why_choose_ritual.years_experience.desc': 'Our experience enables us to provide dignified and professional ritual services.',
      'why_choose_ritual.support_24_7.title': '24/7 Support',
      'why_choose_ritual.support_24_7.desc': 'Our team is ready to help you at any time and day, providing prompt service.',


      // What Makes Us Different Section
      'what_makes_us.title': 'What Makes Us Different',
      'what_makes_us.professionalism.title': 'Professionalism and Experience',
      'what_makes_us.professionalism.desc': `Years of experience and trust - "Ritual Service" funeral bureau has been operating for ${Y} years, so experience allows us to maintain organization. Our goal is to help people in life's most difficult moment - to conduct the ritual process peacefully and with dignity.`,
      'what_makes_us.trust.title': 'Reliable and Transparent Service',
      'what_makes_us.trust.desc': 'We are ready 24 hours a day, 7 days a week to help you organize all your services and specialize in providing memorial services for people of all walks of life.',
      'what_makes_us.care.title': 'Compassion, Special Care',
      'what_makes_us.care.desc': 'Ritual Service staff are ready to help people during this difficult period by going through every detail of the ceremony. Also cares about creating an important and memorable service for your family and loved one.',
      
      // Products Page Specific Translations
      
      // Product Keywords for Related Products
      
      // Product Categories
      
      
      
      
      // Product Features
      
      
      
      
      // Contact CTA
      
      // Services Page

      'services.seo_conclusion': 'Ritual Service provides dignified mourning ceremonies (samgloviaro cerimoniis) and comprehensive burial services (dasaflaveba momsaxureba). Our company - your trusted partner in difficult times.',
      
      // Service Features
      
      // Product Hero Keywords
      
      // Shrouds Product Detail Translations
      
      // Coffins Product Detail Translations
      
      // Other Product SEO Headers
      
      // Related Products
      
      // Other Product SEO Keywords
      
      // Refrigeration Types Section
      
      // Cemetery Accessories Product Detail Translations
      
      // Coffin Types Section
      
      // Service Categories
      
      // Service Details Section
      
      // Service Plan List
      
      // Detailed Service Descriptions
      
      
      
      
      
      
      
      
      
      
      

      // Individual Services Section

      // Individual Service Titles and Descriptions










      
      // New service translations for breadcrumb
    },

    ru: {
      // ---- Restructure 2026-11 (UI strings) ----
      'common.and': 'и',

      // ---- Restructure 2026-11 (UI strings) ----
      'home.coffins_title': 'Гробы[[ - от {FROM_PRICE} лари]]',
      'home.coffins_text': 'Гробы грузинского и украинского производства - от моделей по доступной цене до премиальной коллекции. Доставка по Тбилиси и регионам.',
      'home.georgian_coffins': 'Грузинские гробы',
      'home.ukrainian_coffins': 'Украинские гробы',
      'home.halls_title': 'Траурные залы в трех местах',
      'home.halls_text': 'Благоустроенные, полностью оборудованные траурные залы в Тбилиси - в Глдани, Дигоми и на Джикия.',
      'home.hall_more': 'Смотреть зал',
      'home.cemetery_text': 'Облицовка могил, надгробные камни, надписи и другие работы - с учетом ваших пожеланий и индивидуального дизайна.',
      'home.all_services': 'Все услуги',
      'home.all_cemetery': 'Все услуги на кладбище',

      // ---- Restructure 2026-11 (UI strings) ----
      'media.photo_soon': 'Фото скоро появится',
      'gallery.open': 'Увеличить фото',
      'gallery.close': 'Закрыть',
      'gallery.prev': 'Назад',
      'gallery.next': 'Далее',
      'gallery.play': 'Смотреть видео',
      'catalog.open': 'Смотреть каталог',
      'catalog.close': 'Свернуть',
      'catalog.filter_label': 'Материал',
      'catalog.filter_all': 'Все',
      'catalog.sort_label': 'Сортировка',
      'catalog.sort_order': 'По порядку',
      'catalog.sort_price_asc': 'Цена ↑',
      'catalog.sort_price_desc': 'Цена ↓',
      'catalog.model': 'Модель №{{n}}',
      'catalog.name': 'Наименование',
      'catalog.price': 'Цена',
      'catalog.prices_contact': 'Свяжитесь с нами для уточнения цен.',
      'catalog.gallery_georgian': 'Фотогалерея грузинских гробов',
      'catalog.gallery_ukrainian': 'Фотогалерея украинских гробов',
      'catalog.gallery_note': 'Фотогалерея представлена отдельно от списка цен. Для уточнения конкретного гроба и его стоимости свяжитесь с нами.',
      'catalog.price_tbc': 'Цена уточняется',
      'catalog.coming_soon': 'Модели и цены скоро появятся',
      'catalog.call_for_price': 'Чтобы узнать цену, позвоните нам: {PHONE}',
      'halls.directions': 'Проложить маршрут',
      'halls.all_locations': 'Все филиалы на карте',
      'halls.card_subtitle': 'Траурный зал',
      'related.services': 'Другие услуги',
      'related.cemetery': 'Другие услуги на кладбище',


      // Service detail pages - shared "why us" / contact block
      'services.why_choose_us': 'Почему Ритуал Сервис?',
      'services.experience_20_years': `${RU_Y} опыта в ритуальных услугах`,
      'services.service_24_7': 'Работаем 24/7, днём и ночью',
      'services.professional_team': 'Опытная профессиональная команда',
      'services.individual_approach': 'Индивидуальный подход к каждой семье',
      'services.contact_info': 'Наши филиалы в Тбилиси',
      // Header & Navigation
      'nav.home': 'Похоронный дом - Главная',
      'nav.home_short': 'Главная',
      'nav.submenu': 'Подменю',
      'header.company_name': 'Ритуал Сервис',
      'nav.about': 'О нас',
      
      // Breadcrumb translations for URL segments
      

      // Home Page
      'home.subtitle': 'Предлагаем ритуальные услуги 24 часа в сутки',
      'home.funeral_home': 'Похоронный дом',
      'home.ritual_house': 'Ритуальный дом',
      'home.funeral_bureau_tbilisi': 'Похоронное бюро в Тбилиси',
      'home.funeral_bureau_services': 'Услуги похоронного бюро',
      'home.funeral_bureau': 'Похоронное бюро',

      // Services - 14 Service Cards

      // Products
      'header.phone': `${PHONE_DISPLAY}`,
      // Common SEO Terms
      'seo.funeral_services': 'Ритуальные услуги',
      'seo.burial_services': 'Похоронные услуги',
      'seo.memorial_ceremonies': 'Поминальные церемонии',

      // Services Description
      'services.description': 'Мы предлагаем полный комплекс ритуальных услуг - все необходимое для достойной и организованной церемонии из одного места. Наша цель - быть рядом с вами в трудных ситуациях и учитывать ваши потребности.',

      // Contact & Location
      'contact.24_7_service': '24/7 обслуживание',
      'locations.tbilisi_branches': 'Филиалы в Тбилиси',
      'ritual_offer': '"Ритуал Сервис" предлагает бесплатную первичную консультацию, после которой, при желании, наш ритуальный агент приедет к вам на место.',
      'locations.title': 'Похоронный дом',

      // About & Experience
      'about.20_years_experience': `${RU_Y} опыта`,

      // Call to Actions
      'common.learn_more': 'Узнать больше',
      'coffins.tab_all': 'Все гробы',
      'coffins.tab_georgian': 'Грузинские',
      'coffins.tab_ukrainian': 'Украинские',
      'common.call': 'Позвонить',
      'common.scroll_to_top': 'Прокрутить вверх',

      // Footer
      'footer.quick_links': 'Быстрые ссылки',
      'footer.branches_tbilisi': 'Филиалы в Тбилиси',
      'footer.24_7_service': '24/7 обслуживание',
      'footer.copyright_text': 'Похоронный дом - Ритуальный сервис - Похоронное бюро',

      // Why Choose Us Section
      'why_choose.subtitle': 'Профессиональная команда',
      'why_choose.experience': `${RU_Y} опыта`,
      'why_choose.quality': 'Качественное обслуживание',
      'why_choose.individual_approach': 'Индивидуальный подход',
      'why_choose.agent_visit': 'Визит агента',

      // About Page
      'about.hero.title_new': 'О нас',
      
      'about.what_offer.title_new': 'Что мы предлагаем',
      'about.what_offer.description_new': 'Мы предлагаем комплексные ритуальные услуги, которые включают традиционные похоронные церемонии, транспортировку, мемориальные услуги и религиозные ритуалы.',
      'about.what_offer.image_alt': 'Наши комплексные услуги',
      'about.what_offer.services.traditional': 'Традиционные похоронные услуги',
      'about.what_offer.services.transportation': 'Услуги перевозки',
      'about.what_offer.services.memorial': 'Мемориальные церемонии',
      'about.what_offer.services.religious': 'Религиозные услуги',
      
      'about.our_goal.title': 'Наша цель',
      'about.our_goal.description1': 'Наша основная цель - предоставлять семьям сострадательные, профессиональные и культурно чувствительные похоронные услуги во время их нужды. Мы верим, что каждая жизнь заслуживает быть отпразднованной и каждая семья заслуживает поддержки в процессе скорби.',
      'about.our_goal.description2': 'Мы стремимся быть больше, чем просто поставщиком услуг - мы стремимся быть доверенным партнером в помощи семьям преодолевать один из самых сложных моментов жизни. Наша приверженность совершенству, внимание к деталям и искренняя забота о каждой семье, которой мы служим, движет всем, что мы делаем.',
      'about.our_goal.image_alt': 'Наша приверженность совершенству',
      'about.our_goal.values.compassion.title': 'Сострадание',
      'about.our_goal.values.compassion.description': 'Относимся к каждой семье с эмпатией и пониманием',
      'about.our_goal.values.excellence.title': 'Совершенство',
      'about.our_goal.values.excellence.description': 'Поддерживаем высочайшие стандарты во всех наших услугах',
      'about.our_goal.values.respect.title': 'Уважение',
      'about.our_goal.values.respect.description': 'Почитаем разнообразные традиции и личные пожелания',

      // Ritual Service Description Section
      'ritual_service.title': 'Ритуальный сервис',
      'ritual_service.description': 'Предлагаем организацию поминальных церемоний и полный комплекс ритуальных услуг. В трудные моменты мы будем рядом и позаботимся о каждой ритуальной детали, чтобы уменьшить ваши заботы. Вы можете связаться с нами в любое время - 24/7, в любой день недели. Первичная консультация по ритуальным услугам совершенно бесплатна, а при необходимости наш ритуальный агент приедет на место и поможет решить все вопросы. Для нас главное - сострадание, быстрая реакция, профессионализм и индивидуальный подход к каждому клиенту. Мы предлагаем услуги высочайшего качества, при этом цены адаптированы под ваши потребности и возможности.',
      'ritual_service.view_services': 'Посмотреть наши услуги',

      // Why Choose Ritual Service Section
      'why_choose_ritual.title': 'Почему стоит выбрать Ritual Service?',
      'why_choose_ritual.subtitle': 'Наш ритуальный сервис выделяется профессионализмом, вниманием и индивидуальным подходом. Мы заботимся о каждой детали, чтобы вы могли сохранить спокойствие в трудные времена. Высокое качество, оперативность и сострадание - наши основные принципы.',
      'why_choose_ritual.full_service.title': 'Полная ответственность за сервис',
      'why_choose_ritual.full_service.desc': 'Мы не оставляем вам ничего для выяснения - мы заботимся обо всем: от церемонии, транспортировки, зала и аксессуаров кладбища.',
      'why_choose_ritual.peaceful_environment.title': 'Спокойная обстановка и профессионализм',
      'why_choose_ritual.peaceful_environment.desc': 'Наши залы созданы для того, чтобы семьи могли достойно, спокойно и в умиротворении попрощаться с любимым человеком.',
      'why_choose_ritual.compassion_support.title': 'Сострадание и поддержка',
      'why_choose_ritual.compassion_support.desc': 'Мы не просто поставщики услуг - мы люди, которые стоят рядом с вами. Мы понимаем вашу боль и относимся к каждой детали с уважением.',
      'why_choose_ritual.experience_trust.title': 'Опыт и доверие',
      'why_choose_ritual.experience_trust.desc': 'Многие семьи уже доверяют нам, и мы доказали, что возможно провести церемонию достойно, скромно и без каких-либо лишних расходов. С нами все пройдет спокойно, организованно и по-человечески. Забота о вас - наша главная ответственность.',
      'why_choose_ritual.years_experience.title': `${RU_Y} опыта`,
      'why_choose_ritual.years_experience.desc': 'Наш опыт позволяет нам обеспечить достойное и профессиональное ритуальное обслуживание.',
      'why_choose_ritual.support_24_7.title': '24/7 поддержка',
      'why_choose_ritual.support_24_7.desc': 'Наша команда готова помочь вам в любое время и день, обеспечивая оперативное обслуживание.',

      // What Makes Us Different Section
      'what_makes_us.title': 'Что делает нас особенными',
      'what_makes_us.professionalism.title': 'Профессионализм и опыт',
      'what_makes_us.professionalism.desc': `Многолетний опыт и доверие - похоронное бюро "Ritual Service" функционирует уже ${RU_Y}, поэтому опыт позволяет нам поддерживать организованность. Наша цель - помочь людям в самый сложный момент жизни - провести ритуальный процесс спокойно и достойно.`,
      'what_makes_us.trust.title': 'Надежное и прозрачное обслуживание',
      'what_makes_us.trust.desc': 'Мы готовы 24 часа в сутки, 7 дней в неделю помочь вам организовать все ваши услуги и специализируемся на предоставлении мемориальных услуг для людей всех слоев общества.',
      'what_makes_us.care.title': 'Сострадание, особая забота',
      'what_makes_us.care.desc': 'Персонал Ritual Service готов помочь людям в этот трудный период, пройдя через каждую деталь церемонии. Также заботится о создании важного и запоминающегося обслуживания для вашей семьи и близкого человека.',

      'funeral_planning.cta_description': 'Когда человек переживает самый трудный момент, важно, чтобы рядом с ним была надежная, ответственная и заботливая команда. Именно такими мы и являемся.',
      
      // Products Page Specific Translations
      
      // Product Keywords for Related Products
      
      // Product Categories
      
      
      
      
      // Product Features
      
      
      
      
      // Contact CTA
      
      // Services Page

      'services.seo_conclusion': 'Ритуал Сервис обеспечивает достойные траурные церемонии (samgloviaro cerimoniis) и комплексные услуги по захоронению (dasaflaveba momsaxureba). Наша компания - ваш надежный партнер в трудные времена.',
      
      // Service Features
      
      // Product Hero Keywords
      
      // Shrouds Product Detail Translations
      
      // Coffins Product Detail Translations
      
      // Other Product SEO Headers
      
      // Related Products
      
      // Other Product SEO Keywords
      
      // Refrigeration Types Section
      
      // Cemetery Accessories Product Detail Translations
      
      // Coffin Types Section
      
      // Service Categories
      
      // Service Details Section
      
      // Service Plan List
      
      // Detailed Service Descriptions
      
      
      
      
      
      
      
      
      
      
      

      // Individual Services Section

      // Individual Service Titles and Descriptions










      
      // New service translations for breadcrumb
    }
  };

  constructor(private platformLocation: PlatformLocation) {
    // The language is determined ONLY by the URL (no /ka/ prefix = Georgian,
    // /en/ = English, /ru/ = Russian). PlatformLocation works both during
    // prerender and in the browser, so the server-rendered HTML and the first
    // client render always use the same language (no flash, no hydration
    // mismatch). A previously stored preference is no longer applied: it
    // made "/" render in English/Russian for returning visitors.
    this.currentLanguageSubject.next(parseUrl(this.platformLocation.pathname).lang);
  }

  setLanguage(language: string): void {
    if (this.translations[language] && this.currentLanguageSubject.value !== language) {
      this.currentLanguageSubject.next(language);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  translate(key: string, params?: { [key: string]: string }): string {
    return this.translateIn(this.getCurrentLanguage(), key, params);
  }

  /**
   * Translation in an explicit language (pages pass the language of their
   * route, so the text never depends on when setLanguage() runs).
   * Supports {{param}} and the site placeholders {PHONE}, {YEARS}, {BRAND} ...
   */
  translateIn(language: string, key: string, params?: { [key: string]: string }): string {
    const lang = (this.translations[language] ? language : 'ka') as Lang;
    const translation = this.getNestedTranslation(this.translations[lang], key)
      // Fallback to Georgian if translation not found
      ?? this.getNestedTranslation(this.translations['ka'], key);
    if (!translation) {
      return key;
    }
    return fill(this.interpolateParams(translation, params), lang);
  }

  private getNestedTranslation(obj: Translation, key: string): string {
    // Since translations are stored as flat keys, just return the direct key
    return obj[key] as string;
  }

  private interpolateParams(text: string, params?: { [key: string]: string }): string {
    if (!params) return text;
    
    return Object.keys(params).reduce((result, key) => {
      return result.replace(new RegExp(`{{${key}}}`, 'g'), params[key]);
    }, text);
  }

  // Get all available languages
  getAvailableLanguages(): string[] {
    return Object.keys(this.translations);
  }

}
