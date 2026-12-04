import type { Lang } from './siteContent'
import { business } from './business'

export type LegalSlug = 'privacy' | 'cookies' | 'terms' | 'imprint'

export interface LegalSection {
  heading: string
  /** Paragraphs. A line that starts with "- " renders as a bullet list item. */
  body: string[]
}
export interface LegalDoc {
  title: string
  updated: string
  intro?: string
  sections: LegalSection[]
}

const UPDATED = '2026-12-03'
const addr = [
  business.address.street,
  `${business.address.postalCode} ${business.address.city}`.trim(),
  business.address.country,
]
  .filter(Boolean)
  .join(', ')

export const legal: Record<Lang, Record<LegalSlug, LegalDoc>> = {
  en: {
    imprint: {
      title: 'Legal notice',
      updated: UPDATED,
      intro: 'Information about the provider of this website, as required by law.',
      sections: [
        {
          heading: 'Provider',
          body: [
            `Business: ${business.legalName}`,
            `Trading as: ${business.name}`,
            `Owner / responsible person: ${business.owner}`,
            `Address: ${addr}`,
          ],
        },
        {
          heading: 'Contact',
          body: [`Email: ${business.email}`, `Phone: ${business.phone}`],
        },
        {
          heading: 'Registration',
          body: [
            `Tax number (davčna številka): ${business.taxNumber}`,
            `Registration number (matična številka): ${business.registrationNumber}`,
          ],
        },
        {
          heading: 'Responsibility for content',
          body: [
            `${business.name} is responsible for the content of this website. We take care to keep information accurate and up to date, but we accept no liability for the completeness or currency of the content.`,
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      updated: UPDATED,
      intro:
        'This policy explains what personal data we process when you contact us through this website, why, and the rights you have. We handle your data in line with the EU General Data Protection Regulation (GDPR).',
      sections: [
        {
          heading: 'Who is responsible (data controller)',
          body: [
            `The data controller is ${business.legalName}, ${addr}.`,
            `You can reach us at ${business.email} or ${business.phone} for any question about your data.`,
          ],
        },
        {
          heading: 'What data we collect',
          body: [
            'When you use the enquiry form, it opens your own email application with a message addressed to us. When you send it, we receive the details you provide, which may include:',
            '- your name',
            '- your phone number and email address',
            '- event details (service type, number of guests, chosen or described menu, and any notes you add)',
            'We do not run analytics, advertising or tracking tools, and we do not build profiles about you.',
          ],
        },
        {
          heading: 'Why we use it and the legal basis',
          body: [
            'We use your data only to respond to your enquiry, prepare a menu proposal and quote, and arrange any catering you book.',
            'The legal basis is the taking of steps at your request prior to entering into a contract (GDPR Article 6(1)(b)) and our legitimate interest in responding to enquiries (Article 6(1)(f)).',
          ],
        },
        {
          heading: 'How long we keep it',
          body: [
            'We keep enquiry correspondence only as long as needed to handle your request and any resulting booking, and to meet legal obligations (for example accounting records). After that it is deleted or archived securely.',
          ],
        },
        {
          heading: 'Who we share it with',
          body: [
            'We do not sell your data. We share it only with service providers that help us operate, and only as needed:',
            '- our email provider, through which your enquiry reaches us',
            '- our website hosting provider (Vercel Inc.)',
            '- our content management provider (Contentful GmbH), which stores website content, not your enquiries',
            'Some providers may process data outside Slovenia; where that happens, appropriate safeguards (such as EU Standard Contractual Clauses) apply.',
          ],
        },
        {
          heading: 'Cookies',
          body: [
            'This website uses only essential, functional storage in your browser and no tracking or advertising cookies. See the Cookie policy for details.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'You have the right to access your data, to have it corrected or deleted, to restrict or object to its processing, and to data portability.',
            `To exercise any right, contact us at ${business.email}.`,
            'You also have the right to lodge a complaint with the Slovenian Information Commissioner (Informacijski pooblaščenec, www.ip-rs.si).',
          ],
        },
        {
          heading: 'Changes to this policy',
          body: ['We may update this policy from time to time. The date at the top shows the latest version.'],
        },
      ],
    },
    cookies: {
      title: 'Cookie policy',
      updated: UPDATED,
      intro:
        'We take a privacy-first approach: this website does not use analytics, advertising or tracking cookies.',
      sections: [
        {
          heading: 'What we store',
          body: [
            'We only use essential, functional storage kept in your own browser, not shared with anyone:',
            '- a small cookie that remembers your chosen language (Slovenian or English)',
            '- a note in your browser (local storage) that you have seen this cookie notice, so we do not show it again',
            'Web fonts are served from our own domain, so no font provider sets cookies.',
          ],
        },
        {
          heading: 'No third-party tracking',
          body: [
            'We do not use Google Analytics or any similar analytics, and we run no advertising or social-media tracking pixels on this site.',
          ],
        },
        {
          heading: 'Managing storage',
          body: [
            'You can clear this storage at any time through your browser settings. The site will keep working; it will simply forget your language choice and show the cookie notice again.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of use',
      updated: UPDATED,
      intro: 'These terms govern your use of this website.',
      sections: [
        {
          heading: 'The website and its content',
          body: [
            'This website presents our catering services for information. Menus, courses and any figures are indicative and are always adapted to your event; they are not a binding offer.',
          ],
        },
        {
          heading: 'Enquiries and bookings',
          body: [
            'Sending the enquiry form is a request for information, not a contract. A booking is formed only once we confirm the details, menu and price with you in writing.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            `All text, images, menus and branding on this website belong to ${business.name} unless stated otherwise. You may not reuse them without our written permission.`,
          ],
        },
        {
          heading: 'External links',
          body: [
            'This site may link to third-party websites (for example social media). We are not responsible for their content or their privacy practices.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'The website is provided "as is". We make no warranty that it will be error-free or always available, and we are not liable for any loss arising from its use, to the extent permitted by law.',
          ],
        },
        {
          heading: 'Governing law',
          body: [
            'These terms are governed by the law of the Republic of Slovenia. Any dispute falls under the jurisdiction of the competent court in Slovenia.',
          ],
        },
        {
          heading: 'Contact',
          body: [`Questions about these terms: ${business.email}.`],
        },
      ],
    },
  },

  si: {
    imprint: {
      title: 'Pravno obvestilo',
      updated: UPDATED,
      intro: 'Zakonsko predpisani podatki o ponudniku te spletne strani.',
      sections: [
        {
          heading: 'Ponudnik',
          body: [
            `Podjetje: ${business.legalName}`,
            `Tržno ime: ${business.name}`,
            `Nosilec / odgovorna oseba: ${business.owner}`,
            `Naslov: ${addr}`,
          ],
        },
        {
          heading: 'Kontakt',
          body: [`E-pošta: ${business.email}`, `Telefon: ${business.phone}`],
        },
        {
          heading: 'Registracija',
          body: [
            `Davčna številka: ${business.taxNumber}`,
            `Matična številka: ${business.registrationNumber}`,
          ],
        },
        {
          heading: 'Odgovornost za vsebino',
          body: [
            `Za vsebino te spletne strani je odgovoren ${business.name}. Trudimo se, da so informacije točne in ažurne, ne prevzemamo pa odgovornosti za njihovo popolnost ali aktualnost.`,
          ],
        },
      ],
    },
    privacy: {
      title: 'Politika zasebnosti',
      updated: UPDATED,
      intro:
        'Ta politika pojasnjuje, katere osebne podatke obdelujemo, ko nas kontaktirate prek te spletne strani, zakaj in kakšne pravice imate. Podatke obdelujemo skladno s Splošno uredbo EU o varstvu podatkov (GDPR).',
      sections: [
        {
          heading: 'Kdo je odgovoren (upravljavec)',
          body: [
            `Upravljavec podatkov je ${business.legalName}, ${addr}.`,
            `Za vsa vprašanja glede vaših podatkov smo dosegljivi na ${business.email} ali ${business.phone}.`,
          ],
        },
        {
          heading: 'Katere podatke zbiramo',
          body: [
            'Ko uporabite obrazec za povpraševanje, se odpre vaš e-poštni odjemalec s sporočilom, naslovljenim na nas. Ko ga pošljete, prejmemo podatke, ki jih navedete, kar lahko vključuje:',
            '- vaše ime',
            '- vašo telefonsko številko in e-poštni naslov',
            '- podatke o dogodku (vrsta storitve, število gostov, izbrani ali opisani meni in morebitne opombe)',
            'Ne uporabljamo analitičnih, oglaševalskih ali sledilnih orodij in o vas ne ustvarjamo profilov.',
          ],
        },
        {
          heading: 'Namen in pravna podlaga',
          body: [
            'Podatke uporabljamo izključno za odgovor na vaše povpraševanje, pripravo predloga menija in ponudbe ter izvedbo naročenega cateringa.',
            'Pravna podlaga je izvajanje ukrepov na vašo zahtevo pred sklenitvijo pogodbe (člen 6(1)(b) GDPR) in naš zakoniti interes za odgovor na povpraševanja (člen 6(1)(f)).',
          ],
        },
        {
          heading: 'Kako dolgo hranimo podatke',
          body: [
            'Korespondenco hranimo le toliko časa, kolikor je potrebno za obravnavo vašega povpraševanja in morebitnega naročila ter za izpolnjevanje zakonskih obveznosti (na primer računovodske evidence). Nato jih varno izbrišemo ali arhiviramo.',
          ],
        },
        {
          heading: 'S kom delimo podatke',
          body: [
            'Vaših podatkov ne prodajamo. Delimo jih le s ponudniki storitev, ki nam pomagajo pri delovanju, in le v potrebnem obsegu:',
            '- ponudnikom e-pošte, prek katerega prejmemo vaše povpraševanje',
            '- ponudnikom gostovanja spletne strani (Vercel Inc.)',
            '- ponudnikom sistema za upravljanje vsebin (Contentful GmbH), ki hrani vsebino strani, ne pa vaših povpraševanj',
            'Nekateri ponudniki lahko obdelujejo podatke zunaj Slovenije; v tem primeru veljajo ustrezni zaščitni ukrepi (npr. standardne pogodbene klavzule EU).',
          ],
        },
        {
          heading: 'Piškotki',
          body: [
            'Spletna stran uporablja le nujno, funkcionalno shrambo v vašem brskalniku in nobenih sledilnih ali oglaševalskih piškotkov. Podrobnosti so v Politiki piškotkov.',
          ],
        },
        {
          heading: 'Vaše pravice',
          body: [
            'Imate pravico do dostopa do svojih podatkov, do popravka ali izbrisa, do omejitve ali ugovora obdelavi ter do prenosljivosti podatkov.',
            `Za uveljavljanje katere koli pravice nam pišite na ${business.email}.`,
            'Imate tudi pravico do pritožbe pri Informacijskem pooblaščencu RS (www.ip-rs.si).',
          ],
        },
        {
          heading: 'Spremembe politike',
          body: ['Politiko lahko občasno posodobimo. Datum na vrhu označuje zadnjo različico.'],
        },
      ],
    },
    cookies: {
      title: 'Politika piškotkov',
      updated: UPDATED,
      intro:
        'Zasebnost nam je na prvem mestu: ta spletna stran ne uporablja analitičnih, oglaševalskih ali sledilnih piškotkov.',
      sections: [
        {
          heading: 'Kaj shranjujemo',
          body: [
            'Uporabljamo le nujno, funkcionalno shrambo v vašem brskalniku, ki je ne delimo z nikomer:',
            '- majhen piškotek, ki si zapomni izbrani jezik (slovenščina ali angleščina)',
            '- zabeležko v brskalniku (lokalna shramba), da ste videli to obvestilo o piškotkih, da ga ne prikazujemo znova',
            'Spletne pisave strežemo z lastne domene, zato noben ponudnik pisav ne nastavlja piškotkov.',
          ],
        },
        {
          heading: 'Brez sledenja tretjih oseb',
          body: [
            'Ne uporabljamo Google Analytics ali podobne analitike in na tej strani ne izvajamo oglaševalskih ali družbenih sledilnih pikslov.',
          ],
        },
        {
          heading: 'Upravljanje shrambe',
          body: [
            'Shrambo lahko kadar koli počistite v nastavitvah brskalnika. Stran bo delovala naprej; pozabila bo le vašo izbiro jezika in znova pokazala obvestilo o piškotkih.',
          ],
        },
      ],
    },
    terms: {
      title: 'Pogoji uporabe',
      updated: UPDATED,
      intro: 'Ti pogoji urejajo uporabo te spletne strani.',
      sections: [
        {
          heading: 'Spletna stran in vsebina',
          body: [
            'Ta spletna stran informativno predstavlja naše catering storitve. Meniji, hodi in morebitne številke so okvirni in se vedno prilagodijo vašemu dogodku; ne predstavljajo zavezujoče ponudbe.',
          ],
        },
        {
          heading: 'Povpraševanja in naročila',
          body: [
            'Oddaja obrazca za povpraševanje je prošnja za informacije, ne pogodba. Naročilo nastane šele, ko vam pisno potrdimo podrobnosti, meni in ceno.',
          ],
        },
        {
          heading: 'Intelektualna lastnina',
          body: [
            `Vsa besedila, slike, meniji in blagovna znamka na tej strani pripadajo ${business.name}, razen če je navedeno drugače. Brez našega pisnega dovoljenja jih ni dovoljeno ponovno uporabiti.`,
          ],
        },
        {
          heading: 'Zunanje povezave',
          body: [
            'Stran lahko vsebuje povezave do spletnih mest tretjih oseb (npr. družbena omrežja). Za njihovo vsebino in ravnanje z zasebnostjo ne odgovarjamo.',
          ],
        },
        {
          heading: 'Odgovornost',
          body: [
            'Spletna stran je na voljo „takšna, kot je“. Ne jamčimo, da bo brez napak ali vedno dosegljiva, in v obsegu, ki ga dovoljuje zakon, ne odgovarjamo za škodo, ki bi nastala zaradi njene uporabe.',
          ],
        },
        {
          heading: 'Veljavno pravo',
          body: [
            'Za te pogoje velja pravo Republike Slovenije. Za morebitne spore je pristojno stvarno pristojno sodišče v Sloveniji.',
          ],
        },
        {
          heading: 'Kontakt',
          body: [`Vprašanja o teh pogojih: ${business.email}.`],
        },
      ],
    },
  },
}
