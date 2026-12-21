/**
 * CENTRAL BUSINESS CONFIGURATION
 * ------------------------------------------------------------------
 * All values below are EDITABLE PLACEHOLDERS. Replace them with the
 * real business details before launch. Nothing else in the codebase
 * hardcodes contact information.
 */

export const WHATSAPP_NUMBER = '+91 9727066872';

export const site = {
  name: 'Maravelle Textiles',
  shortName: 'Maravelle',
  tagline: 'Premium B2B Textile Manufacturing',
  description:
  'Reliable B2B textile manufacturing with quality-focused production, flexible requirements, and direct inquiry support.',
  phone: '+91 9727066872',
  phones: ['+91 9727066872', '+91 9825246646'],
  email: 'sales@raishagroup.com',
  addressLines: [
  'Raisha Tex',
  'Plot No. 19, 20 Anjani Ind. Estate, Part 4/B',
  'Gothan, Surat'],

  hours: [
  { day: 'Monday – Saturday', time: '10:00 — 19:00 IST' },
  { day: 'Sunday', time: 'Closed (inquiries answered next working day)' }],

  mapQuery: '21.2781092,72.8663157',
  mapUrl: 'https://maps.app.goo.gl/z34tsqdcQRpQLGoj6?g_st=com.google.maps.preview.copy'
};

export const seo = {
  title: 'Raisha — Elegance in Every Weave',
  description: site.description,
  ogImage: '/toWEBP/product-01.webp'

};

export const navLinks = [
{ label: 'Home', to: '/' },
{ label: 'About', to: '/about' },
{ label: 'Products', to: '/products' },
{ label: 'Manufacturing', to: '/manufacturing' },
{ label: 'Quality', to: '/quality' },
{ label: 'Export', to: '/export' },
{ label: 'Contact', to: '/contact' }];