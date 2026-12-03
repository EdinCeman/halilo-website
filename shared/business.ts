/**
 * Single source of truth for the business's details (name, address, phone...).
 * Used by structured data (JSON-LD), the legal pages, and the footer.
 *
 * ⚠️ Items in [brackets] are PLACEHOLDERS — replace with the real registered
 * details before relying on the legal pages. Nothing here is fabricated.
 */
export const business = {
  name: 'Halilo Catering',
  // Registered legal entity, e.g. "Halilo, catering, Alen Halilović s.p."
  legalName: '[Registered business name]',
  owner: 'Alen Halilović',
  email: 'catering@halilo.si',
  // NOTE: the site previously showed "+368 70 925 495" — +368 is not a valid
  // country code; corrected to +386 (Slovenia). Confirm the exact number.
  phone: '+386 70 925 495',
  phoneHref: 'tel:+38670925495',
  address: {
    street: '[Street and number]',
    postalCode: '[Postal code]',
    city: '[City]',
    region: 'Obalno-kraška',
    country: 'Slovenia',
    countryCode: 'SI',
  },
  taxNumber: '[Tax number / davčna številka]',
  registrationNumber: '[Registration number / matična številka]',
  social: {
    instagram: 'https://www.instagram.com/halilo_catering',
    facebook: 'https://www.facebook.com/',
  },
  // Human description of the catchment area (used in copy, not a hard claim).
  areaServed: 'Slovenian coast & Istria',
} as const
