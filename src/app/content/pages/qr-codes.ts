import { LocalizedPage } from '../types';
// TEMP-HIDDEN: qr-codes - this page is not routed, linked or listed anywhere (see registry.ts / site-structure.ts); kept for restoration.

/**
 * /services/qr-codes - new page (C6). No photo yet -> media placeholder.
 * TODO(RS-Q10): if the QR service is connected to memento.ge (already linked
 * in the footer), add a link here. Default: no link.
 */
export const QR_CODES: LocalizedPage = {
  ka: {
    seo: {
      title: 'QR კოდი საფლავის ქვაზე | რიტუალ სერვისი',
      description: 'ინდივიდუალური QR კოდი საფლავის ქვაზე - ფოტოები, ვიდეოები და მოგონებები ერთი დასკანერებით.',
      keywords: 'QR კოდი, QR კოდი საფლავზე, QR კოდი საფლავის ქვაზე, ციფრული მემორიალი, qr kodi, qr kodi saflavze',
    },
    hero: {
      h1: 'QR კოდები საფლავის ქვებისთვის',
      imageAlt: 'QR კოდი საფლავის ქვაზე',
    },
    blocks: [
      { type: 'p', text: 'გთავაზობთ საფლავის ქვაზე დასამონტაჟებელ ინდივიდუალურ QR კოდებს. მისი დასკანერებით შესაძლებელია გარდაცვლილის შესახებ ინფორმაციის, ფოტოების, ვიდეოებისა და მოგონებების ნახვა.' },
      { type: 'highlight', text: 'თანამედროვე და განსაკუთრებული შესაძლებლობა საყვარელი ადამიანის ხსოვნის უკვდავსაყოფად.' },
    ],
  },
  en: {
    seo: {
      title: 'QR Code for a Gravestone | Ritual Service',
      description: 'A personal QR code on the gravestone - photos, videos and memories with a single scan.',
      keywords: 'QR code gravestone, QR code for grave, memorial QR code, digital memorial, Tbilisi',
    },
    hero: {
      h1: 'QR Codes for Gravestones',
      imageAlt: 'QR code on a gravestone',
    },
    blocks: [
      { type: 'p', text: 'We offer personal QR codes for mounting on gravestones. Scanning the code opens information about the deceased, as well as photos, videos and memories.' },
      { type: 'highlight', text: 'A modern and meaningful way to keep the memory of a loved one alive.' },
    ],
  },
  ru: {
    seo: {
      title: 'QR-код на надгробный камень | Ритуал Сервис',
      description: 'Индивидуальный QR-код на надгробии - фотографии, видео и воспоминания одним сканированием.',
      keywords: 'QR-код на памятник, QR-код на надгробие, QR-код на могилу, цифровой мемориал, Тбилиси',
    },
    hero: {
      h1: 'QR-коды для надгробных камней',
      imageAlt: 'QR-код на надгробном камне',
    },
    blocks: [
      { type: 'p', text: 'Мы предлагаем индивидуальные QR-коды для установки на надгробный камень. Отсканировав код, можно увидеть информацию об усопшем, фотографии, видео и воспоминания.' },
      { type: 'highlight', text: 'Современная и особенная возможность сохранить память о близком человеке.' },
    ],
  },
};
