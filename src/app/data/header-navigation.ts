import { Lang } from './site-config';
import { DropdownSection, PageNode, isNavChild, navItems, pageById } from './site-structure';

export type HeaderDropdownSection = DropdownSection;

export interface HeaderNavEntry {
  page: PageNode;
  section?: HeaderDropdownSection;
  items: { page: PageNode; child: boolean; fragment?: string }[];
}

function namedPage(id: string, navLabel?: Record<Lang, string>): PageNode {
  const page = pageById(id);
  return navLabel ? { ...page, navLabel } : page;
}

function item(id: string, label?: Record<Lang, string>, child = false) {
  return { page: namedPage(id, label), child };
}

const groupedServices = new Set(['transportation', 'hearse', 'microbus', 'hall', 'mourning-hall']);

/** Header-only groups and wording; page titles and URLs remain independent. */
export const HEADER_NAV: HeaderNavEntry[] = [
  {
    page: pageById('services'), section: 'services',
    items: [
      ...navItems('services').filter(p => !groupedServices.has(p.id))
        .map(page => ({ page, child: isNavChild(page, 'services') })),
      item('transportation', { ka: 'ტრანსპორტი', en: 'Transport', ru: 'Транспорт' }),
      item('hearse', { ka: 'კატაფალკი', en: 'Hearse', ru: 'Катафалк' }, true),
      item('microbus', { ka: 'სტუმრების ტრანსპორტირება', en: 'Guest Transportation', ru: 'Перевозка гостей' }, true),
      item('transportation', undefined, true),
      item('hall', { ka: 'სარიტუალო სივრცეები', en: 'Funeral Spaces', ru: 'Ритуальные залы' }),
      item('mourning-hall', { ka: 'საპანაშვიდე დარბაზი', en: 'Mourning Hall', ru: 'Траурный зал' }, true),
      item('hall', { ka: 'საქელეხო დარბაზი', en: 'Memorial Reception Hall', ru: 'Зал для поминок' }, true),
    ],
  },
  {
    page: pageById('coffins'), section: 'coffins',
    items: navItems('coffins').map(page => ({ page, child: false })),
  },
  {
    page: pageById('cemetery-services'), section: 'cemetery',
    items: navItems('cemetery').flatMap(page => page.id === 'metal-letters' ? [
      item(page.id, { ka: 'საფლავის წარწერა', en: 'Gravestone Inscriptions', ru: 'Надписи на надгробии' }),
      { ...item(page.id, { ka: 'საფლავის ქვაზე ხატვა', en: 'Gravestone Painting', ru: 'Роспись на надгробии' }), fragment: 'stone-painting' },
    ] : [{ page, child: isNavChild(page, 'cemetery') }]),
  },
  { page: pageById('prices'), items: [] },
  { page: pageById('about'), items: [] },
  { page: pageById('locations'), items: [] },
];
