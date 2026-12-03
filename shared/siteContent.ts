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
    servicesTitle: 'Three ways to be served',
    servicesBody:
      'Pick the level of service your event needs — we handle the rest, from menu design to the last plate cleared.',
    stepsTitle: 'How it works',
    menusKicker: 'Our menus',
    menusTitle: 'Pick a starting point',
    menusBody:
      'Every menu is a starting point — we adapt courses, portions and pricing to your event, dietary needs and the season.',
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
        body: 'The complete service, run by our team from setup to cleanup.',
        points: [
          'Cooking on site',
          'Waiters and bar service',
          'Tables, linen, glassware and chafing dishes',
        ],
      },
      {
        no: '02',
        title: 'Food delivery',
        body: 'We cook your selected menu and set up the food corner at your address.',
        points: [
          'Menu agreed in advance',
          'Delivered hot and arranged on site',
          'Equipment collected the next day',
        ],
      },
      {
        no: '03',
        title: 'Sweets and desserts',
        body: 'An optional dessert table, on its own or alongside any service.',
        points: ['Celebration cakes', 'Cake pops and muffins', 'Dessert table styling'],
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
      { title: 'Private dinners', body: 'A chef and service team at your own table.' },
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
    serviceOptions: ['Full catering', 'Food delivery', 'Sweets and desserts', 'Not sure yet'],
    menus: [
      {
        slug: 'coastal-wedding',
        title: 'Coastal wedding menu',
        subtitle: 'Plated, four courses',
        description: 'Adriatic-leaning dinner for larger celebrations — served plated with a full waiting team.',
        courses: [
          'Marinated seabass with citrus and olive oil',
          'Hand-rolled pasta with langoustine ragout',
          'Slow-cooked lamb, potato purée, seasonal greens',
          'Almond tart with roasted stone fruit',
        ],
        tags: ['Plated', 'Wedding'],
      },
      {
        slug: 'business-lunch',
        title: 'Business lunch buffet',
        subtitle: 'Buffet, three courses',
        description: 'Light, quick and elegant — designed for company days and offsites without slowing the room down.',
        courses: [
          'Antipasti board with cured meats and pickled vegetables',
          'Risotto of the day, vegetarian option always included',
          'Grilled chicken and seasonal fish plates',
          'Coffee bar with mignardises',
        ],
        tags: ['Buffet', 'Corporate'],
      },
      {
        slug: 'grill-barbecue',
        title: 'Grill and barbecue selection',
        subtitle: 'Live station, four courses',
        description: 'Grill fired on site with a rotating cut of meats, fish and vegetables — best for gardens and terraces.',
        courses: [
          'Charred sourdough, herb butter, marinated olives',
          'Grilled octopus, potato and caper salad',
          'Mixed grill — beef, chicken, sausage, seasonal fish',
          'Grilled peaches with mascarpone and honey',
        ],
        tags: ['Live station', 'Outdoor'],
      },
      {
        slug: 'vegetarian-tasting',
        title: 'Vegetarian tasting',
        subtitle: 'Plated, five courses',
        description: 'Plant-forward multi-course tasting built around what is coming out of the region each week.',
        courses: [
          'Whipped ricotta, roasted beetroot, walnut',
          'Chestnut soup with brown butter',
          'Ravioli of pumpkin and sage',
          'Wood-oven aubergine, tahini, pomegranate',
          'Warm chocolate and olive oil cake',
        ],
        tags: ['Vegetarian', 'Tasting'],
      },
      {
        slug: 'sweet-table',
        title: 'Sweet table',
        subtitle: 'Dessert display',
        description: 'A styled dessert table with a mix of small pastries, cake pops and a celebration cake to cut.',
        courses: [
          'Celebration cake, tailored to the event',
          'Assorted cake pops and mini éclairs',
          'Fruit tartlets and macarons',
          'Coffee and espresso bar',
        ],
        tags: ['Dessert', 'Add-on'],
      },
      {
        slug: 'cocktail-reception',
        title: 'Cocktail reception',
        subtitle: 'Standing service',
        description: 'Canapés and finger food designed for standing receptions and grand openings — guests keep moving.',
        courses: [
          'Assorted canapés with cured fish and vegetables',
          'Mini brioche sliders with slow-cooked meats',
          'Croquettes and arancini',
          'Sweet bites and Prosecco service',
        ],
        tags: ['Reception', 'Finger food'],
      },
      {
        slug: 'family-style',
        title: 'Family-style dinner',
        subtitle: 'Shared platters, three courses',
        description: 'Large shared platters passed at the table — relaxed, generous and made for private gatherings.',
        courses: [
          'Charcuterie and cheese boards with focaccia',
          'Roasted seasonal vegetables and grains',
          'Whole roasted fish and slow-braised beef',
          'Family cake with fresh cream and berries',
        ],
        tags: ['Shared', 'Private'],
      },
      {
        slug: 'kids-menu',
        title: 'Kids menu',
        subtitle: 'Two courses, kid-friendly',
        description: 'A small, familiar menu for children — designed to run alongside any of the adult menus.',
        courses: [
          'Pasta with tomato sauce or butter',
          'Breaded chicken and roasted potatoes',
          'Fresh fruit and vanilla ice cream',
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
    servicesTitle: 'Trije načini strežbe',
    servicesBody:
      'Izberite raven storitve, ki jo vaš dogodek potrebuje — za vse ostalo poskrbimo mi, od sestave menija do pospravljenega prostora.',
    stepsTitle: 'Kako poteka',
    menusKicker: 'Naši meniji',
    menusTitle: 'Izberite izhodišče',
    menusBody:
      'Vsak meni je izhodišče — jedi, količine in cene prilagodimo dogodku, prehranskim željam in letnemu času.',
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
        body: 'Popolna storitev, ki jo naša ekipa vodi od postavitve do pospravljanja.',
        points: [
          'Kuhanje na mestu dogodka',
          'Natakarji in strežba pijače',
          'Mize, prti, steklovina in grelne posode',
        ],
      },
      {
        no: '02',
        title: 'Dostava hrane',
        body: 'Skuhamo izbrani meni in na vašem naslovu postavimo kotiček s hrano.',
        points: [
          'Meni dogovorjen vnaprej',
          'Dostavljeno toplo in postavljeno na mestu',
          'Opremo prevzamemo naslednji dan',
        ],
      },
      {
        no: '03',
        title: 'Sladice',
        body: 'Neobvezna sladka miza, samostojno ali ob katerikoli storitvi.',
        points: ['Torte za praznovanja', 'Cake pops in mafini', 'Postavitev sladke mize'],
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
      {
        title: 'Catering za podjetja',
        body: 'Na lokaciji za teambuildinge, otvoritve in dneve podjetja.',
      },
      { title: 'Poroke', body: 'Večerje s celotno strežbo in barom.' },
      { title: 'Rojstni dnevi', body: 'Od družinskih kosil do okroglih obletnic.' },
      { title: 'Zabave', body: 'Kotički s hrano in prigrizki za večerne dogodke.' },
      { title: 'Otvoritve', body: 'Stoječi sprejemi, ki ohranjajo gibanje gostov.' },
      { title: 'Zasebne večerje', body: 'Kuhar in strežba za vašo lastno mizo.' },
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
    serviceOptions: ['Celoten catering', 'Dostava hrane', 'Sladice', 'Še ne vem'],
    menus: [
      {
        slug: 'coastal-wedding',
        title: 'Poročni meni ob obali',
        subtitle: 'Plated meni, štiri hode',
        description: 'Večerja z jadranskim pridihom za večja praznovanja — servirano plated s celotno strežbo.',
        courses: [
          'Marinirani brancin s citrusi in oljčnim oljem',
          'Ročno rezane testenine z ragujem iz škampov',
          'Počasi pečena jagnjetina, krompirjev pire, sezonska zelenjava',
          'Mandljeva tortica s pečenim koščičastim sadjem',
        ],
        tags: ['Plated', 'Poroka'],
      },
      {
        slug: 'business-lunch',
        title: 'Poslovno kosilo na bifeju',
        subtitle: 'Bife, trije hodi',
        description: 'Lahek, hiter in eleganten meni — za dneve podjetja in dogodke, ki morajo teči nemoteno.',
        courses: [
          'Antipasti deska s pršutom in kislo zelenjavo',
          'Rižota dneva, vegetarijanska različica vedno na voljo',
          'Piščanec z žara in sezonske ribe',
          'Kavni kotiček z mignardises',
        ],
        tags: ['Bife', 'Poslovno'],
      },
      {
        slug: 'grill-barbecue',
        title: 'Izbor z žara',
        subtitle: 'Postaja v živo, štirje hodi',
        description: 'Žar postavimo na lokaciji — mesa, ribe in zelenjava, ki jih pripravljamo pred gosti.',
        courses: [
          'Pečen kruh z zeliščnim maslom in oljkami',
          'Hobotnica z žara, krompir in kapre',
          'Mešano meso z žara — govedina, piščanec, klobasa, sezonska riba',
          'Breskve z žara z mascarponejem in medom',
        ],
        tags: ['Postaja v živo', 'Zunaj'],
      },
      {
        slug: 'vegetarian-tasting',
        title: 'Vegetarijanska degustacija',
        subtitle: 'Plated meni, pet hodov',
        description: 'Rastlinsko usmerjen degustacijski meni, pripravljen okoli sezonske ponudbe regije.',
        courses: [
          'Rikota, pečena rdeča pesa, oreh',
          'Kostanjeva juha z rjavim maslom',
          'Ravioli z bučami in žajbljem',
          'Jajčevec iz krušne peči, tahini, granatno jabolko',
          'Topla čokoladna torta z oljčnim oljem',
        ],
        tags: ['Vegetarijansko', 'Degustacija'],
      },
      {
        slug: 'sweet-table',
        title: 'Sladka miza',
        subtitle: 'Postavitev sladic',
        description: 'Postavljena sladka miza z izborom drobnih sladic, cake popsov in slavnostno torto za rezanje.',
        courses: [
          'Slavnostna torta po dogovoru',
          'Cake pops in mini eclair sladice',
          'Sadne tartice in makroni',
          'Kavni in espresso kotiček',
        ],
        tags: ['Sladice', 'Dodatek'],
      },
      {
        slug: 'cocktail-reception',
        title: 'Stoječi sprejem',
        subtitle: 'Stoječa strežba',
        description: 'Prigrizki in prstna hrana za stoječe sprejeme in otvoritve — gostje se prosto premikajo.',
        courses: [
          'Izbor prigrizkov z ribami in zelenjavo',
          'Mini brioche sliderji s počasi pečenim mesom',
          'Krokete in arancini',
          'Sladki grižljaji in strežba peninice',
        ],
        tags: ['Sprejem', 'Prstna hrana'],
      },
      {
        slug: 'family-style',
        title: 'Družinski slog',
        subtitle: 'Deljeni pladnji, trije hodi',
        description: 'Veliki deljeni pladnji, ki jih predamo na mizo — sproščeno, obilno in za zasebna praznovanja.',
        courses: [
          'Deske narezkov in sirov s fokačo',
          'Pečena sezonska zelenjava in žita',
          'Cela pečena riba in počasi kuhana govedina',
          'Družinska torta s smetano in gozdnimi sadeži',
        ],
        tags: ['Deljeno', 'Zasebno'],
      },
      {
        slug: 'kids-menu',
        title: 'Otroški meni',
        subtitle: 'Dva hoda za najmlajše',
        description: 'Manjši, prijazen meni za otroke — teče ob katerem koli meniju za odrasle.',
        courses: [
          'Testenine z omako ali maslom',
          'Panirani piščanec in pečen krompir',
          'Sveže sadje in vanilijev sladoled',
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
