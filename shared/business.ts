/**
 * Single source of truth for the business's details (name, address, phone...).
 * Used by structured data (JSON-LD), the legal pages, and the footer.
 *
 * ⚠️ Items in [brackets] are PLACEHOLDERS — replace with the real registered
 * details before relying on the legal pages. Nothing here is fabricated.
 */
export const business = {
  name: 'Halilo Catering',
  legalName: 'HALILO CATERING, Alen Halilović s.p.',
  owner: 'Alen Halilović',
  email: 'catering@halilo.si',
  // NOTE: the site previously showed "+368 70 925 495" — +368 is not a valid
  // country code; corrected to +386 (Slovenia). Confirm the exact number.
  phone: '+386 70 925 495',
  phoneHref: 'tel:+38670925495',
  address: {
    street: 'Stara cesta 10',
    postalCode: '1370',
    city: 'Logatec',
    region: '',
    country: 'Slovenia',
    countryCode: 'SI',
  },
  // davčna številka — not VAT-registered (ni zavezanec za DDV)
  taxNumber: '14204495',
  registrationNumber: '9504702000',
  social: {
    instagram: 'https://www.instagram.com/halilo_catering',
    facebook: 'https://www.facebook.com/',
  },
  // Human description of the catchment area (used in copy, not a hard claim).
  areaServed: 'Slovenia',
} as const
