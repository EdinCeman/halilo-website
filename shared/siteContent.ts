export type Lang = 'en' | 'si'

export interface Service {
  no: string
  title: string
  body: string
  points: string[]
  ctaLabel?: string
  ctaHref?: string
}

export interface Step {
  no: string
  title: string
  body: string
}

export interface EventItem {
  title: string
  body: string
}

export interface Quote {
  text: string
  who: string
}

export interface Menu {
  slug?: string
  title: string
  subtitle?: string
  description: string
  image?: string
  courses: string[]
  tags?: string[]
}

export interface Photo {
  src: string
  alt: string
}

export interface Copy {
  navServices: string
  navRefs: string
  navEvents: string
  navContact: string
  navOrder: string
  langSwitch: string
  ctaOrder: string
  ctaMore: string
  ctaOrderShort: string
  welcomeKicker: string
  welcomeTitle: string
  welcomeBody: string
  statYears: string
  servicesKicker: string
  servicesTitle: string
  servicesBody: string
  stepsTitle: string
  menusKicker: string
  menusTitle: string
  menusBody: string
  menusPagePrev: string
  menusPageNext: string
  menusCourseHeading: string
  refsKicker: string
  refsTitle: string
  refsBody: string
  eventsKicker: string
  eventsTitle: string
  igTitle: string
  orderKicker: string
  orderTitle: string
  orderBody: string
  thanksTitle: string
  thanksBody: string
  thanksAgain: string
  fName: string
  fPhone: string
  fEmail: string
  fService: string
  fGuests: string
  fMenu: string
  fCustomMenu: string
  fNotes: string
  fSubmit: string
  fNote: string
  menuCustomOption: string
  footerBlurb: string
  footerContact: string
  footerNav: string
  services: Service[]
  steps: Step[]
  events: EventItem[]
  quotes: Quote[]
  menus: Menu[]
  serviceOptions: string[]
  gallery: Photo[]
  instagram: Photo[]
}

export const copy: Record<Lang, Copy> = {
  en: {
    navServices: 'Services',
    navRefs: 'References',
    navEvents: 'Events',
    navContact: 'Contact',
    navOrder: 'Order',
    langSwitch: 'SI',
    ctaOrder: 'Order a service',
    ctaMore: 'See more',
    ctaOrderShort: 'Request this',
    welcomeKicker: 'Welcome',
    welcomeTitle: 'Catering that carries the evening',
    welcomeBody:
      'From a plated wedding dinner to a food corner set up at your address, we cook on site, serve with a full team and leave the space exactly as we found it.',
    statYears: 'Years of events',
    servicesKicker: 'What we do',
    servicesTitle: 'Four ways to be served',
    servicesBody:
      'Pick the level of service your event needs — we handle the rest, from menu design to the last plate cleared.',
    stepsTitle: 'How it works',
    menusKicker: 'Menu themes',
    menusTitle: 'Pick a menu theme',
    menusBody:
      'Each theme is a starting point — we build the exact dishes, portions and pricing around your guests, their dietary needs and the season.',
    menusPagePrev: 'Previous',
    menusPageNext: 'Next',
    menusCourseHeading: 'Offer',
    refsKicker: 'References',
    refsTitle: 'What we have already served',
    refsBody:
      'A selection from recent events — private villas, offices and celebrations across the coast.',
    eventsKicker: 'Occasions',
    eventsTitle: 'Events we cover',
    igTitle: 'More from our kitchen',
    orderKicker: 'Order',
    orderTitle: 'Tell us about your event',
    orderBody:
      'Send the details and we come back within one working day with a menu proposal and a price.',
    thanksTitle: 'Thank you',
    thanksBody:
      'Your mail client just opened with the enquiry — send it and we will reply within one working day.',
    thanksAgain: 'Send another',
    fName: 'Full name',
    fPhone: 'Phone number',
    fEmail: 'Email',
    fService: 'Service type',
    fGuests: 'Number of people',
    fMenu: 'Menu',
    fCustomMenu: 'Your ideal menu',
    fNotes: 'Anything else we should know',
    fSubmit: 'Send enquiry',
    fNote: 'Submitting opens your mail client with the enquiry addressed to catering@halilo.si.',
    menuCustomOption: "Custom — I'll describe it below",
    footerBlurb: 'Full catering, food delivery and desserts for special events.',
    footerContact: 'Contact',
    footerNav: 'Sections',
    services: [
      {
        no: '01',
        title: 'Full catering',
        body: 'The complete savoury service, run by our team from setup to cleanup.',
        points: [
          'Cooking on site',
          'Waiters and bar service',
          'Tables, linen, glassware and chafing dishes',
        ],
      },
      {
        no: '02',
        title: 'Food delivery',
        body: 'We cook your selected savoury menu and set up the food corner at your address.',
        points: [
          'Menu agreed in advance',
          'Delivered hot and arranged on site',
          'Equipment collected the next day',
        ],
      },
      {
        no: '03',
        title: 'Full catering with sweets & desserts',
        body: 'Our full on-site service, finished with a styled dessert table.',
        points: [
          'Everything in full catering',
          'Celebration cakes and dessert table',
          'Cake pops, muffins and sweets',
        ],
      },
      {
        no: '04',
        title: 'Food delivery with sweets & desserts',
        body: 'Your delivered menu, plus a selection of sweets and desserts.',
        points: [
          'Everything in food delivery',
          'Celebration cakes and sweet table',
          'Cake pops, muffins and pastries',
        ],
      },
    ],
    steps: [
      {
        no: '1',
        title: 'Tell us the date',
        body: 'Send the form with your guest count, place and the kind of event.',
      },
      {
        no: '2',
        title: 'We propose a menu',
        body: 'Within a working day you get a menu and a firm price for the service.',
      },
      {
        no: '3',
        title: 'We take over',
        body: 'We arrive, cook, serve and clear — you stay with your guests.',
      },
    ],
    events: [
      { title: 'Office catering', body: 'On site for teambuildings, launches and company days.' },
      { title: 'Weddings', body: 'Full-service dinners with waiters and bar.' },
      { title: 'Birthdays', body: 'From family lunches to milestone parties.' },
      { title: 'Parties', body: 'Food corners and finger food for evening events.' },
      { title: 'Grand openings', body: 'Standing receptions that keep guests moving.' },
      { title: 'Public events', body: 'Catering for schools, institutions and larger public gatherings.' },
      { title: 'Private dinners', body: 'A chef and service team at your own table.' },
      { title: 'Prom nights', body: 'Catering for graduation balls and school proms.' },
      { title: 'Custom events', body: 'Something else in mind? We sit down with you and plan the food and setup for any occasion — commemorations, funerals and more.' },
    ],
    quotes: [
      {
        text: 'Cooked in front of our guests and still had every course out on time. The villa looked untouched afterwards.',
        who: 'Placeholder — wedding, 90 guests',
      },
      {
        text: 'The food corner arrived set up and warm. Our team barely noticed the handover.',
        who: 'Placeholder — office teambuilding',
      },
      {
        text: 'The dessert table was the thing everyone photographed.',
        who: 'Placeholder — 40th birthday',
      },
    ],
    serviceOptions: ['Full catering', 'Food delivery', 'Full catering with sweets & desserts', 'Food delivery with sweets & desserts', 'Not sure yet'],
    menus: [
      {
        slug: 'halal',
        title: 'Menu without pork (Halal)',
        subtitle: 'Halal-friendly',
        description:
          'A complete menu prepared entirely without pork, so every guest can share the same table.',
        courses: [
          'Grilled chicken skewers',
          'Beef čevapčiči with ajvar',
          'Slow-roasted lamb',
          'Rice pilaf and grilled vegetables',
          'Baklava',
        ],
        tags: ['Halal', 'No pork'],
      },
      {
        slug: 'vegetarian',
        title: 'Vegetarian menu',
        subtitle: 'Meat-free',
        description:
          'A seasonal, vegetable-led menu that never feels like a compromise.',
        courses: [
          'Whipped ricotta with roasted beetroot',
          'Wild mushroom risotto',
          'Stuffed peppers and grilled halloumi',
          'Seasonal cheese board',
          'Warm chocolate cake',
        ],
        tags: ['Vegetarian'],
      },
      {
        slug: 'vegan',
        title: 'Vegan menu',
        subtitle: 'Fully plant-based',
        description:
          '100% plant-based dishes, built around the freshest produce of the week.',
        courses: [
          'Hummus and warm flatbread',
          'Grilled vegetable and chickpea platter',
          'Coconut curry with rice',
          'Quinoa and roasted pumpkin salad',
          'Fruit and sorbet',
        ],
        tags: ['Vegan', 'Plant-based'],
      },
      {
        slug: 'platters',
        title: 'Food platters',
        subtitle: 'Cured meats & cheese boards',
        description:
          'Generous grazing boards of cured meats, cheeses and all the trimmings.',
        courses: [
          'Selection of cured meats and salami',
          'Local and international cheeses',
          'Olives, pickles and dips',
          'Dried fruit, nuts and honey',
          'Fresh bread and crackers',
        ],
        tags: ['Platters', 'Grazing'],
      },
      {
        slug: 'finger-food',
        title: 'Finger food',
        subtitle: 'Bite-size, standing events',
        description:
          'Easy, hand-held bites for receptions and standing events.',
        courses: [
          'Crispy chicken fingers',
          'Croissant sandwiches',
          'Mini quiches and savoury pastries',
          'Vegetable spring rolls',
          'Assorted canapés',
        ],
        tags: ['Finger food', 'Reception'],
      },
      {
        slug: 'with-soup',
        title: 'Menu with soup',
        subtitle: 'Warm starter included',
        description:
          'A hearty, full menu that opens with a warm soup course.',
        courses: [
          'Soup of the day',
          'Main course of your choice',
          'Seasonal side dishes',
          'Fresh salad',
          'Dessert',
        ],
        tags: ['Warm', 'Classic'],
      },
      {
        slug: 'classic',
        title: 'Three-course classic',
        subtitle: 'Starter, main, dessert',
        description:
          'A timeless three-course menu, plated or served family-style.',
        courses: [
          'Seasonal starter',
          'Choice of meat or fish main',
          'Side dishes',
          'Dessert and coffee',
        ],
        tags: ['Classic', 'Plated'],
      },
      {
        slug: 'kids',
        title: 'Kids menu',
        subtitle: 'Kid-friendly favourites',
        description:
          'A small, familiar menu for the youngest guests, ready alongside any theme.',
        courses: [
          'Pasta with tomato or butter',
          'Breaded chicken and potatoes',
          'Fresh fruit',
          'Ice cream',
        ],
        tags: ['Kids'],
      },
    ],
    gallery: [
      { src: '/design/poolside-corner.webp', alt: 'Poolside food corner' },
      { src: '/design/plated-service.webp', alt: 'Plated service' },
      { src: '/design/dessert-table.webp', alt: 'Dessert table' },
      { src: '/design/grill-station.webp', alt: 'Grill station' },
      { src: '/design/buffet-setup.webp', alt: 'Buffet setup' },
    ],
    instagram: [
      { src: '/design/poolside-corner.webp', alt: 'Poolside food corner' },
      { src: '/design/dessert-table.webp', alt: 'Dessert table' },
      { src: '/design/buffet-setup.webp', alt: 'Buffet setup' },
      { src: '/design/plated-service.webp', alt: 'Plated service' },
      { src: '/design/grill-station.webp', alt: 'Grill station' },
    ],
  },
  si: {
    navServices: 'Storitve',
    navRefs: 'Reference',
    navEvents: 'Dogodki',
    navContact: 'Kontakt',
    navOrder: 'Naročite',
    langSwitch: 'EN',
    ctaOrder: 'Naročite storitev',
    ctaMore: 'Poglejte več',
    ctaOrderShort: 'Povprašajte',
    welcomeKicker: 'Dobrodošli',
    welcomeTitle: 'Catering, ki nosi ves večer',
    welcomeBody:
      'Od poročne večerje do postavljenega kotička s hrano na vašem naslovu — kuhamo na mestu dogodka, strežemo s celotno ekipo in prostor zapustimo takšen, kot smo ga našli.',
    statYears: 'Let dogodkov',
    servicesKicker: 'Kaj počnemo',
    servicesTitle: 'Štirje načini strežbe',
    servicesBody:
      'Izberite raven storitve, ki jo vaš dogodek potrebuje — za vse ostalo poskrbimo mi, od sestave menija do pospravljenega prostora.',
    stepsTitle: 'Kako poteka',
    menusKicker: 'Tipi menijev',
    menusTitle: 'Izberite tip menija',
    menusBody:
      'Vsak tip je izhodišče — natančne jedi, količine in cene prilagodimo vašim gostom, njihovim prehranskim potrebam in letnemu času.',
    menusPagePrev: 'Nazaj',
    menusPageNext: 'Naprej',
    menusCourseHeading: 'Ponudba',
    refsKicker: 'Reference',
    refsTitle: 'Kar smo že postregli',
    refsBody: 'Izbor z nedavnih dogodkov — zasebne vile, podjetja in praznovanja po obali.',
    eventsKicker: 'Priložnosti',
    eventsTitle: 'Dogodki, ki jih pokrivamo',
    igTitle: 'Več iz naše kuhinje',
    orderKicker: 'Naročilo',
    orderTitle: 'Povejte nam o svojem dogodku',
    orderBody:
      'Pošljite podatke in v enem delovnem dnevu se oglasimo s predlogom menija in ceno.',
    thanksTitle: 'Hvala',
    thanksBody:
      'Vaš e-poštni odjemalec se je odprl s povpraševanjem — pošljite ga in odgovorimo v enem delovnem dnevu.',
    thanksAgain: 'Pošlji novo',
    fName: 'Ime in priimek',
    fPhone: 'Telefonska številka',
    fEmail: 'E-pošta',
    fService: 'Vrsta storitve',
    fGuests: 'Število oseb',
    fMenu: 'Meni',
    fCustomMenu: 'Vaš idealni meni',
    fNotes: 'Druge pomembne informacije',
    fSubmit: 'Pošlji povpraševanje',
    fNote: 'Oddaja odpre vaš e-poštni odjemalec s sporočilom na catering@halilo.si.',
    menuCustomOption: 'Po meri — opisujem spodaj',
    footerBlurb: 'Celoten catering, dostava hrane in sladice za posebne dogodke.',
    footerContact: 'Kontakt',
    footerNav: 'Razdelki',
    services: [
      {
        no: '01',
        title: 'Celoten catering',
        body: 'Popolna slana storitev, ki jo naša ekipa vodi od postavitve do pospravljanja.',
        points: [
          'Kuhanje na mestu dogodka',
          'Natakarji in strežba pijače',
          'Mize, prti, steklovina in grelne posode',
        ],
      },
      {
        no: '02',
        title: 'Dostava hrane',
        body: 'Skuhamo izbrani slani meni in na vašem naslovu postavimo kotiček s hrano.',
        points: [
          'Meni dogovorjen vnaprej',
          'Dostavljeno toplo in postavljeno na mestu',
          'Opremo prevzamemo naslednji dan',
        ],
      },
      {
        no: '03',
        title: 'Celoten catering s sladicami',
        body: 'Naša celotna storitev na lokaciji, zaključena s sladko mizo.',
        points: [
          'Vse iz celotnega cateringa',
          'Torte in sladka miza',
          'Cake pops, mafini in sladice',
        ],
      },
      {
        no: '04',
        title: 'Dostava hrane s sladicami',
        body: 'Vaš dostavljeni meni z izborom sladic.',
        points: [
          'Vse iz dostave hrane',
          'Torte in sladka miza',
          'Cake pops, mafini in pecivo',
        ],
      },
    ],
    steps: [
      {
        no: '1',
        title: 'Sporočite datum',
        body: 'Pošljite obrazec s številom gostov, krajem in vrsto dogodka.',
      },
      {
        no: '2',
        title: 'Predlagamo meni',
        body: 'V delovnem dnevu prejmete meni in dokončno ceno storitve.',
      },
      {
        no: '3',
        title: 'Prevzamemo mi',
        body: 'Pridemo, kuhamo, strežemo in pospravimo — vi ostanete med gosti.',
      },
    ],
    events: [
      { title: 'Catering za podjetja', body: 'Na lokaciji za teambuildinge, otvoritve in dneve podjetja.' },
      { title: 'Poroke', body: 'Večerje s celotno strežbo in barom.' },
      { title: 'Rojstni dnevi', body: 'Od družinskih kosil do okroglih obletnic.' },
      { title: 'Zabave', body: 'Kotički s hrano in prigrizki za večerne dogodke.' },
      { title: 'Otvoritve', body: 'Stoječi sprejemi, ki ohranjajo gibanje gostov.' },
      { title: 'Javni dogodki', body: 'Catering za šole, ustanove in večje javne dogodke.' },
      { title: 'Zasebne večerje', body: 'Kuhar in strežba za vašo lastno mizo.' },
      { title: 'Maturantski plesi', body: 'Catering za maturantske plese in šolske prireditve.' },
      { title: 'Dogodki po meri', body: 'Imate v mislih kaj drugega? Skupaj se usedemo in načrtujemo hrano ter postavitev za vsako priložnost — žalne slovesnosti, pogrebi in drugo.' },
    ],
    quotes: [
      {
        text: 'Kuhali so pred gosti in vsaka hoja je prišla točno. Vila je bila po dogodku kot nova.',
        who: 'Nadomestno besedilo — poroka, 90 gostov',
      },
      {
        text: 'Kotiček s hrano je prispel postavljen in topel. Ekipa prevzema skoraj ni opazila.',
        who: 'Nadomestno besedilo — teambuilding',
      },
      {
        text: 'Sladka miza je bila tisto, kar so vsi fotografirali.',
        who: 'Nadomestno besedilo — 40. rojstni dan',
      },
    ],
    serviceOptions: ['Celoten catering', 'Dostava hrane', 'Celoten catering s sladicami', 'Dostava hrane s sladicami', 'Še ne vem'],
    menus: [
      {
        slug: 'halal',
        title: 'Meni brez svinjine (Halal)',
        subtitle: 'Primerno halal',
        description:
          'Popoln meni, pripravljen povsem brez svinjine, da lahko vsi gostje delijo isto mizo.',
        courses: [
          'Piščančji nabodljaji z žara',
          'Čevapčiči z ajvarjem',
          'Počasi pečena jagnjetina',
          'Riž pilav in zelenjava z žara',
          'Baklava',
        ],
        tags: ['Halal', 'Brez svinjine'],
      },
      {
        slug: 'vegetarian',
        title: 'Vegetarijanski meni',
        subtitle: 'Brez mesa',
        description:
          'Sezonski meni, osredotočen na zelenjavo, ki nikoli ni kompromis.',
        courses: [
          'Stepena rikota s pečeno rdečo peso',
          'Rižota z gozdnimi gobami',
          'Polnjene paprike in haloumi z žara',
          'Sezonska sirna plošča',
          'Topla čokoladna torta',
        ],
        tags: ['Vegetarijansko'],
      },
      {
        slug: 'vegan',
        title: 'Veganski meni',
        subtitle: 'Povsem rastlinski',
        description:
          '100% rastlinske jedi, pripravljene iz najsvežejše tedenske ponudbe.',
        courses: [
          'Humus in topla lepinja',
          'Plošča zelenjave z žara in čičerike',
          'Kokosov curry z rižem',
          'Solata s kvinojo in pečeno bučo',
          'Sadje in sorbet',
        ],
        tags: ['Vegansko', 'Rastlinsko'],
      },
      {
        slug: 'platters',
        title: 'Narezki in plošče',
        subtitle: 'Suhomesnati izdelki in siri',
        description:
          'Obilne plošče suhomesnatih izdelkov, sirov in prilog.',
        courses: [
          'Izbor suhomesnatih izdelkov in salam',
          'Domači in tuji siri',
          'Olive, kisle kumarice in namazi',
          'Suho sadje, oreščki in med',
          'Svež kruh in krekerji',
        ],
        tags: ['Narezki', 'Prigrizki'],
      },
      {
        slug: 'finger-food',
        title: 'Prstna hrana',
        subtitle: 'Grižljaji za stoječe dogodke',
        description:
          'Enostavni grižljaji za sprejeme in stoječe dogodke.',
        courses: [
          'Hrustljavi piščančji trakci',
          'Sendviči iz rogljičkov',
          'Mini quiche in slano pecivo',
          'Zelenjavni spring rolls',
          'Izbor prigrizkov (canapé)',
        ],
        tags: ['Prstna hrana', 'Sprejem'],
      },
      {
        slug: 'with-soup',
        title: 'Meni z juho',
        subtitle: 'Vključena topla juha',
        description:
          'Obilen meni, ki se začne s toplo juho.',
        courses: [
          'Juha dneva',
          'Glavna jed po izbiri',
          'Sezonske priloge',
          'Sveža solata',
          'Sladica',
        ],
        tags: ['Toplo', 'Klasično'],
      },
      {
        slug: 'classic',
        title: 'Klasični trije hodi',
        subtitle: 'Predjed, glavna jed, sladica',
        description:
          'Brezčasni meni treh hodov, plated ali družinsko postrežen.',
        courses: [
          'Sezonska predjed',
          'Glavna jed z mesom ali ribo',
          'Priloge',
          'Sladica in kava',
        ],
        tags: ['Klasično', 'Plated'],
      },
      {
        slug: 'kids',
        title: 'Otroški meni',
        subtitle: 'Priljubljene jedi za otroke',
        description:
          'Manjši, domač meni za najmlajše goste, na voljo ob katerem koli tipu.',
        courses: [
          'Testenine z omako ali maslom',
          'Panirani piščanec in krompir',
          'Sveže sadje',
          'Sladoled',
        ],
        tags: ['Otroci'],
      },
    ],
    gallery: [
      { src: '/design/poolside-corner.webp', alt: 'Kotiček s hrano ob bazenu' },
      { src: '/design/plated-service.webp', alt: 'Krožnična strežba' },
      { src: '/design/dessert-table.webp', alt: 'Sladka miza' },
      { src: '/design/grill-station.webp', alt: 'Postaja z žarom' },
      { src: '/design/buffet-setup.webp', alt: 'Postavitev bifeja' },
    ],
    instagram: [
      { src: '/design/poolside-corner.webp', alt: 'Kotiček s hrano ob bazenu' },
      { src: '/design/dessert-table.webp', alt: 'Sladka miza' },
      { src: '/design/buffet-setup.webp', alt: 'Postavitev bifeja' },
      { src: '/design/plated-service.webp', alt: 'Krožnična strežba' },
      { src: '/design/grill-station.webp', alt: 'Postaja z žarom' },
    ],
  },
}

export const LANGS: Lang[] = ['en', 'si']

// The reactive state and the useSiteContent() composable live in
// app/composables/useSiteContent.ts, which imports `copy` from here as the
// built-in fallback. This file stays framework-free so the Contentful
// setup/seed scripts (plain Node) can import the same data and types.
