export type Language = 'es' | 'en';
export type PreorderProductId = 'alfa-v1' | 'mano-v1';

const sharedBrand = {
  name: 'BIOCY',
  fullName: 'BIOCY Corporation',
  handle: '@biocy_corp',
  slogan: 'Beyond The Evolution',
  email: 'contacto@biocy.co',
  logoBlack: '/assets/biocy/logo-biocy-black.png',
  logoFull: '/assets/biocy/logo-biocy-completo.png',
  taglineTitle: 'Beyond The Evolution',
};

const esContent = {
  meta: {
    title: 'BIOCY Corporation — Beyond The Evolution | Preventa Alfa V1.0 y Mano V1.0',
    description:
      'Beyond The Evolution. Hacemos prototipos biónicos hoy pensando en el futuro: soluciones de movilidad accesibles para animales y personas. Preventa Alfa V1.0 y Mano V1.0.',
  },
  brand: {
    ...sharedBrand,
    taglineBody:
      'Prototipando hoy soluciones biónicas accesibles y de alto rendimiento para animales y personas desde Colombia.',
    country: 'Colombia',
  },
  nav: {
    ariaLabel: 'Navegación principal',
    menuLabel: 'Menú',
    links: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Alfa V1.0', href: '#alfa-v1' },
      { label: 'Mano V1.0', href: '#mano-v1' },
      { label: 'Nosotros', href: '#mision' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  hero: {
    brandWord: 'BIOCY',
    features: ['Biónica', 'Movilidad', 'Prototipado', 'Bienestar'],
    defaultActiveFeature: 1,
    headline: 'Beyond The Evolution',
    description:
      'Hacemos prototipos biónicos hoy pensando en el futuro: soluciones de movilidad accesibles para animales y personas.',
    ctaLabel: 'Reservar preventa',
    scrollAria: 'Desplazar hacia abajo',
    heroImage: '/assets/biocy/hero-alfa-v1.jpeg',
    heroVideoWebm: '/assets/biocy/hero-alfa-v1.webm',
    heroVideoMp4: '/assets/biocy/hero-alfa-v1.mp4',
    heroPoster: '/assets/biocy/hero-alfa-v1-poster.webp',
    heroAlt:
      'Perro pastor alemán con prótesis delantera biónica Alfa V1.0 en fibra de carbono y violeta prototipo',
  },
  proof: {
    disciplinesAria: 'Disciplinas de ingeniería de BIOCY',
    headingPrefix: 'Ingeniería biónica con ',
    headingAccent: 'rigor técnico',
    headingSuffix: ' y propósito humano',
    disciplines: [
      'Biónica',
      'Biomedicina',
      'Biomecánica',
      'Electrónica',
      'Diseño Industrial',
      'Prototipado 3D',
    ],
    mission: {
      badge: 'Nuestra Misión',
      image: '/assets/biocy/mano-v1-enbrazo.jpeg',
      imageAlt: 'Prótesis biónica Mano V1.0 con encaje en fibra de carbono ajustada en antebrazo',
      quote:
        '“Crear dispositivos biónicos accesibles y de alto rendimiento para seres humanos y animales, prototipando hoy con rigor técnico para resolver retos reales de movilidad y bienestar.”',
      author: '— BIOCY Corporation · Beyond The Evolution',
    },
  },
  benefits: {
    headingPrefix: 'El futuro de la movilidad, ',
    headingAccent: 'prototipado hoy',
    subtitle:
      'Redefinimos la tecnología biónica desde Colombia para construir soluciones más naturales, funcionales y accesibles rumbo a 2030.',
    roadmapCard: {
      topLabel: 'Hoja de ruta',
      value: '2019→2030',
      bottomLabel: 'De un salón de clases en Colombia al mundo',
    },
    macroCard: {
      bgImage: '/assets/biocy/mano-v1-2.jpeg',
      alt: 'Detalle macro de articulaciones mecánicas y palma con isotipo BIOCY en Mano V1.0',
    },
    demandCard: {
      kicker: 'IMPACTO ESTIMADO · LATAM',
      headline: 'perros al año requieren apoyo protésico',
      subcopy: 'Cada reserva de Alfa V1.0 valida y acelera el primer lote piloto accesible.',
    },
    linesCard: {
      bgImage: '/assets/biocy/alfa-v1-labrador.jpeg',
      alt: 'Labrador con prótesis delantera Alfa V1.0 en Violeta Prototipo',
      badgeText: 'Prototipos V1.0',
      statBig: '2 líneas',
      statSub: 'Movilidad biónica animal y humana',
    },
    statusBar: {
      text: 'BEYOND THE EVOLUTION · LOTE 01',
    },
  },
  products: [
    {
      id: 'alfa-v1' as PreorderProductId,
      eyebrow: 'Prótesis canina · Prototipo en desarrollo',
      title: 'Alfa V1.0',
      shortType: 'Canina',
      paragraphs: [
        'Inspirada en prótesis atléticas de carrera, Alfa V1.0 integra un encaje en fibra de carbono y un diseño tipo blade pensado para ofrecer amortiguación y promover una pisada más natural tras una amputación delantera. Disponible para reserva anticipada en Violeta Prototipo y Gris Técnico / Negro.',
      ],
      ctaLabel: 'Reservar Alfa V1.0',
      image: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
      imageAlt: 'Chihuahua usando prótesis canina delantera Alfa V1.0 en acabado Gris Técnico',
      imagePosition: 'left' as const,
      imageFit: 'cover' as const,
      objectPosition: 'center 45%',
      editions: ['Violeta Prototipo', 'Gris Técnico / Negro'],
    },
    {
      id: 'mano-v1' as PreorderProductId,
      eyebrow: 'Biónica humana · Prototipo en desarrollo',
      title: 'Mano V1.0',
      shortType: 'Humana',
      paragraphs: [
        'Diseñada con precisión mecánica y articulación independiente en dedos y pulgar, Mano V1.0 se integra mediante un socket ergonómico en fibra de carbono para impulsar una movilidad cotidiana más natural y accesible. Disponible para reserva anticipada en Edición Prototipo y Edición Negro / Gris.',
      ],
      ctaLabel: 'Reservar Mano V1.0',
      image: '/assets/biocy/mano-v1-2.jpeg',
      imageAlt: 'Prototipo de mano biónica articulada Mano V1.0 con sello BIOCY en palma',
      imagePosition: 'right' as const,
      imageFit: 'contain' as const,
      objectPosition: 'center center',
      editions: ['Edición Prototipo (Morado / Verde / Lila)', 'Edición Negro / Gris'],
    },
  ],
  gallery: {
    title: 'BIOCY',
    subtitle:
      'Más allá de la evolución: ingeniería biónica diseñada en Colombia para devolver movimiento natural a animales y personas.',
    images: {
      img5: {
        src: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
        alt: 'Alfa V1.0 acabado Gris Técnico en perro pequeño',
      },
      img3: {
        src: '/assets/biocy/mano-v1-enbrazo.jpeg',
        alt: 'Mano V1.0 Edición Prototipo en antebrazo con socket en fibra de carbono',
      },
      img4: {
        src: '/assets/biocy/mano-v1-2.jpeg',
        alt: 'Vista palmar de Mano V1.0 con articulaciones mecánicas y sello BIOCY',
      },
      img1: {
        src: '/assets/biocy/hero-alfa-v1.jpeg',
        alt: 'Pastor alemán usando prótesis canina delantera Alfa V1.0 en Violeta Prototipo',
      },
      img2: {
        src: '/assets/biocy/alfa-v1-labrador.jpeg',
        alt: 'Alfa V1.0 Violeta Prototipo en labrador',
      },
      heroWide: {
        src: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
        alt: 'Mano V1.0 Edición Negro / Gris con socket en fibra de carbono',
      },
    },
  },
  credibility: {
    badgeTop: 'Nacidos en 2019',
    badgeBottom: 'Ingeniería multidisciplinaria · Colombia',
    headingPrefix: 'Construido por quienes creen en ',
    headingAccent: 'otro futuro',
    subtitle:
      'Integramos ingeniería, medicina, biomedicina, electrónica y diseño para avanzar paso a paso hacia soluciones transformadoras.',
    cards: [
      {
        image: '/assets/biocy/ing-sara.jpeg',
        imageAlt: 'Ing. Sara Eraso — Dirección y Visión de BIOCY Corporation',
        imageFit: 'contain' as const,
        objectPosition: 'center bottom',
        tag: 'Visión de Marca',
        quote:
          '“Nuestro objetivo para 2030 es claro: consolidarnos como referentes en biónica de vanguardia que redefina la movilidad tanto de personas como de animales.”',
        name: 'Ing. Sara Eraso',
        role: 'Dirección y Visión · BIOCY Corp',
      },
      {
        image: '/assets/biocy/ing-sara.jpeg',
        imageAlt: 'Ing. Sara Eraso — Ingeniería y Diseño de Prototipos en BIOCY Corporation',
        imageFit: 'contain' as const,
        objectPosition: 'center bottom',
        tag: 'Ingeniería y Diseño',
        quote:
          '“Cada articulación de Mano V1.0 y cada curvatura de Alfa V1.0 responden a pruebas reales de ergonomía, resistencia y accesibilidad.”',
        name: 'Ing. Sara Eraso',
        role: 'Ingeniería y Diseño de Prototipos · BIOCY Corp',
      },
      {
        image: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
        imageAlt: 'Enfoque clínico y validación biomecánica veterinaria',
        imageFit: 'cover' as const,
        objectPosition: 'center center',
        tag: 'Enfoque Clínico / Veterinario',
        quote:
          '“El desarrollo transparente junto a especialistas permite crear dispositivos responsables, funcionales y pensados para el bienestar diario.”',
        name: 'Amperi Solutions',
        role: 'Validación Biomecánica y Bienestar',
      },
    ],
  },
  blog: {
    heading: 'BIOCY Insights',
    subtitle:
      'Avances de prototipado, diseño biomecánico y noticias sobre el desarrollo de Alfa V1.0, Mano V1.0 y nuestra visión al 2030.',
    ctaLabel: 'Ver más',
    ctaHref: 'https://www.instagram.com/biocy_corp',
    featured: {
      category: 'Alfa V1.0',
      date: 'Dic 2026',
      title: 'Cómo el diseño tipo blade amortigua cada paso en Alfa V1.0',
      image: '/assets/biocy/alfa-v1-labrador.jpeg',
      href: '#alfa-v1',
    },
    secondary: [
      {
        category: 'Mano V1.0',
        date: 'Dic 2026',
        title: 'Anatomía de Mano V1.0: articulaciones, socket y ergonomía',
        image: '/assets/biocy/mano-v1-2.jpeg',
        href: '#mano-v1',
      },
      {
        category: 'Historia',
        date: 'Nov 2026',
        title: 'Del cuaderno de 2019 a nuestra visión biónica para 2030',
        image: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
        href: '#mision',
      },
    ],
  },
  faq: {
    headingPrefix: 'Menos dudas. ',
    headingAccent: 'Más futuro.',
    subtitle:
      'Respuestas transparentes sobre nuestros prototipos en desarrollo y cómo funciona la preventa de Alfa V1.0 y Mano V1.0.',
    badgeText: 'FAQ',
    sideImage: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
    sideImageAlt: 'Mano V1.0 Edición Negro / Gris ajustada en brazo con socket de fibra de carbono',
    items: [
      {
        q: '¿Qué es BIOCY Corporation?',
        a: 'Somos una empresa multidisciplinaria nacida en Colombia en 2019 enfocada en crear prótesis y dispositivos biónicos accesibles para personas y animales.',
      },
      {
        q: '¿Qué significa que Alfa V1.0 y Mano V1.0 estén en preventa?',
        a: 'Ambos dispositivos son prototipos en desarrollo activo. La preventa te permite reservar cupo en el primer lote de producción piloto, acceder a actualizaciones directas y participar en el proceso de ajuste.',
      },
      {
        q: '¿Las prótesis se adaptan a las medidas de cada usuario o mascota?',
        a: 'Sí. Cada unidad requiere evaluación de medidas para fabricar un socket ergonómico personalizado que se ajuste de forma cómoda y segura al muñón.',
      },
      {
        q: '¿Debo consultar a un médico o veterinario antes de usar una prótesis?',
        a: 'Siempre. Nuestros dispositivos están en etapa de prototipado y su adaptación debe acompañarse de la valoración de un veterinario ortopedista o un profesional de la salud según el caso.',
      },
      {
        q: '¿Qué materiales utilizan Alfa V1.0 y Mano V1.0?',
        a: 'Combinan sockets en fibra de carbono ligera, conectores metálicos de precisión y polímeros técnicos de alta resistencia diseñados para durabilidad y confort.',
      },
      {
        q: '¿En qué colores estarán disponibles en el primer lote?',
        a: 'Alfa V1.0 se podrá reservar en Violeta Prototipo y en acabado Gris/Negro; Mano V1.0 estará disponible en Edición Prototipo (morado/verde/lila) y en acabado Negro/Gris.',
      },
      {
        q: '¿Realizan envíos fuera de Colombia?',
        a: 'Iniciamos las entregas piloto y el acompañamiento técnico principalmente en Colombia, con proyección de expansión internacional conforme avancen los lotes de fabricación.',
      },
      {
        q: '¿Cómo puedo resolver dudas o aliarme con BIOCY?',
        a: 'Puedes escribirnos directamente a través de nuestro formulario de preventa o seguir el avance semanal en Instagram y Threads como @biocy_corp.',
      },
    ],
  },
  footer: {
    companyHeading: 'BIOCY Corp',
    preorderHeading: 'Preventa',
    companyLinks: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Alfa V1.0', href: '#alfa-v1' },
      { label: 'Mano V1.0', href: '#mano-v1' },
      { label: 'Nosotros', href: '#mision' },
      { label: 'Insights', href: '#insights' },
    ],
    legalLinks: [
      { label: 'Condiciones de Preventa', href: '#faq' },
      { label: 'Acompañamiento Clínico', href: '#faq' },
      { label: 'Preguntas Frecuentes', href: '#faq' },
    ],
    socials: [
      { name: 'Instagram', handle: '@biocy_corp', href: 'https://www.instagram.com/biocy_corp' },
      { name: 'Threads', handle: '@biocy_corp', href: 'https://www.threads.net/@biocy_corp' },
    ],
  },
  modal: {
    previewAria: 'Vista previa del prototipo seleccionado',
    batchLabel: 'LOTE PILOTO 01 · CO',
    kicker: 'BIOCY CORP · PREVENTA V1.0',
    title: 'Reservar preventa',
    closeAria: 'Cerrar formulario',
    step1: '01 / PROTOTIPO',
    step2: '02 / ACABADO',
    step3: '03 / RESERVA',
    selectProtoAria: 'Seleccionar prototipo',
    selectFinishAria: 'Acabado / Edición',
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Tu nombre',
    phoneLabel: 'WhatsApp / Teléfono',
    phonePlaceholder: '+57 300 000 0000',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'nombre@correo.com',
    notesLabel: 'Ciudad y notas (opcional)',
    notesPlaceholder: 'Ciudad, tamaño o contexto...',
    disclaimer:
      'Prototipo en desarrollo activo. La adaptación requiere valoración médica o veterinaria ortopédica previa.',
    consentLabel:
      'Autorizo el tratamiento de mis datos personales por BIOCY Corporation conforme a la Ley 1581 de 2012 (Habeas Data) para gestionar esta reserva.',
    submitPrefix: 'Confirmar reserva de',
    submittingLabel: 'Enviando reserva...',
    errorGeneric:
      'No pudimos registrar tu reserva en este momento. Intenta de nuevo o escríbenos por @biocy_corp.',
    successTag: 'SOLICITUD REGISTRADA · LOTE 01',
    successGreetingPrefix: '¡Gracias,',
    successGreetingFallback: 'por confiar en BIOCY',
    successBodyPrefix: 'Registramos tu solicitud para',
    successBodyIn: 'en',
    successBodySuffix:
      'Nuestro equipo técnico te contactará para coordinar la evaluación de medidas y el acompañamiento clínico/veterinario.',
    successFollow: 'Seguimiento semanal:',
    successBack: 'Volver al sitio',
    specs: {
      'alfa-v1': {
        code: 'SPEC // ALFA-V1',
        category: 'Prótesis canina delantera · Blade',
        spec: 'Socket fibra de carbono · Amortiguación dinámica',
        editions: [
          {
            label: 'Violeta Prototipo',
            shortLabel: 'Violeta Prototipo',
            previewAlt: 'Alfa V1.0 en acabado Violeta Prototipo',
          },
          {
            label: 'Gris Técnico / Negro',
            shortLabel: 'Gris Técnico / Negro',
            previewAlt: 'Alfa V1.0 en acabado Gris Técnico / Negro',
          },
        ],
      },
      'mano-v1': {
        code: 'SPEC // MANO-V1',
        category: 'Biónica humana · Articulación independiente',
        spec: 'Socket fibra de carbono · Dedos y pulgar articulados',
        editions: [
          {
            label: 'Edición Prototipo (Morado / Verde / Lila)',
            shortLabel: 'Edición Prototipo',
            previewAlt: 'Mano V1.0 Edición Prototipo con sello BIOCY',
          },
          {
            label: 'Edición Negro / Gris',
            shortLabel: 'Negro / Gris',
            previewAlt: 'Mano V1.0 Edición Negro / Gris en fibra de carbono',
          },
        ],
      },
    },
  },
};

export type SiteContent = typeof esContent;

const enContent: SiteContent = {
  meta: {
    title: 'BIOCY Corporation — Beyond The Evolution | Alfa V1.0 & Mano V1.0 Pre-Order',
    description:
      'Beyond The Evolution. Prototyping accessible, high-performance bionic mobility solutions for animals and humans from Colombia. Pre-order Alfa V1.0 and Mano V1.0.',
  },
  brand: {
    ...sharedBrand,
    taglineBody:
      'Prototyping accessible, high-performance bionic solutions for animals and humans today from Colombia.',
    country: 'Colombia',
  },
  nav: {
    ariaLabel: 'Primary navigation',
    menuLabel: 'Menu',
    links: [
      { label: 'Home', href: '#inicio' },
      { label: 'Alfa V1.0', href: '#alfa-v1' },
      { label: 'Mano V1.0', href: '#mano-v1' },
      { label: 'About', href: '#mision' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  hero: {
    brandWord: 'BIOCY',
    features: ['Bionics', 'Mobility', 'Prototyping', 'Well-being'],
    defaultActiveFeature: 1,
    headline: 'Beyond The Evolution',
    description:
      'We build bionic prototypes today with the future in mind: accessible mobility solutions for animals and humans.',
    ctaLabel: 'Reserve Pre-Order',
    scrollAria: 'Scroll down',
    heroImage: '/assets/biocy/hero-alfa-v1.jpeg',
    heroVideoWebm: '/assets/biocy/hero-alfa-v1.webm',
    heroVideoMp4: '/assets/biocy/hero-alfa-v1.mp4',
    heroPoster: '/assets/biocy/hero-alfa-v1-poster.webp',
    heroAlt:
      'German Shepherd wearing the Alfa V1.0 carbon-fiber and prototype-violet front-leg bionic prosthesis',
  },
  proof: {
    disciplinesAria: 'BIOCY engineering disciplines',
    headingPrefix: 'Bionic engineering with ',
    headingAccent: 'technical rigor',
    headingSuffix: ' and human purpose',
    disciplines: [
      'Bionics',
      'Biomedicine',
      'Biomechanics',
      'Electronics',
      'Industrial Design',
      '3D Prototyping',
    ],
    mission: {
      badge: 'Our Mission',
      image: '/assets/biocy/mano-v1-enbrazo.jpeg',
      imageAlt: 'Mano V1.0 bionic hand prosthesis with carbon-fiber socket fitted on forearm',
      quote:
        '“To create accessible, high-performance bionic devices for humans and animals—prototyping today with technical rigor to solve real mobility and well-being challenges.”',
      author: '— BIOCY Corporation · Beyond The Evolution',
    },
  },
  benefits: {
    headingPrefix: 'The future of mobility, ',
    headingAccent: 'prototyped today',
    subtitle:
      'Redefining bionic technology from Colombia to build more natural, functional, and accessible solutions toward 2030.',
    roadmapCard: {
      topLabel: 'Roadmap',
      value: '2019→2030',
      bottomLabel: 'From a classroom in Colombia to the world',
    },
    macroCard: {
      bgImage: '/assets/biocy/mano-v1-2.jpeg',
      alt: 'Macro view of mechanical finger joints and embossed BIOCY palm on Mano V1.0',
    },
    demandCard: {
      kicker: 'ESTIMATED IMPACT · LATAM',
      headline: 'dogs every year need prosthetic support',
      subcopy: 'Every Alfa V1.0 reservation validates and accelerates our first accessible pilot batch.',
    },
    linesCard: {
      bgImage: '/assets/biocy/alfa-v1-labrador.jpeg',
      alt: 'Labrador wearing the Alfa V1.0 front-leg prosthesis in Prototype Violet',
      badgeText: 'V1.0 Prototypes',
      statBig: '2 lines',
      statSub: 'Animal & human bionic mobility',
    },
    statusBar: {
      text: 'BEYOND THE EVOLUTION · BATCH 01',
    },
  },
  products: [
    {
      id: 'alfa-v1' as PreorderProductId,
      eyebrow: 'Canine Prosthesis · Active Prototype',
      title: 'Alfa V1.0',
      shortType: 'Canine',
      paragraphs: [
        'Inspired by athletic running blades, Alfa V1.0 combines a carbon-fiber socket with a curved blade architecture engineered to absorb impact and promote a more natural stride after front-limb amputation. Available for early reservation in Prototype Violet and Technical Grey / Black.',
      ],
      ctaLabel: 'Reserve Alfa V1.0',
      image: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
      imageAlt: 'Chihuahua wearing the Alfa V1.0 canine front-leg prosthesis in Technical Grey',
      imagePosition: 'left' as const,
      imageFit: 'cover' as const,
      objectPosition: 'center 45%',
      editions: ['Prototype Violet', 'Technical Grey / Black'],
    },
    {
      id: 'mano-v1' as PreorderProductId,
      eyebrow: 'Human Bionics · Active Prototype',
      title: 'Mano V1.0',
      shortType: 'Human',
      paragraphs: [
        'Engineered with mechanical precision and independent finger and thumb articulation, Mano V1.0 pairs with an ergonomic carbon-fiber socket to enable more natural, accessible everyday dexterity. Available for early reservation in Prototype Edition and Black / Grey Edition.',
      ],
      ctaLabel: 'Reserve Mano V1.0',
      image: '/assets/biocy/mano-v1-2.jpeg',
      imageAlt: 'Articulated Mano V1.0 bionic hand prototype featuring the BIOCY palm emblem',
      imagePosition: 'right' as const,
      imageFit: 'contain' as const,
      objectPosition: 'center center',
      editions: ['Prototype Edition (Purple / Green / Lilac)', 'Black / Grey Edition'],
    },
  ],
  gallery: {
    title: 'BIOCY',
    subtitle:
      'Beyond the evolution: bionic engineering designed in Colombia to restore natural movement for animals and humans.',
    images: {
      img5: {
        src: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
        alt: 'Alfa V1.0 Technical Grey finish on a small dog',
      },
      img3: {
        src: '/assets/biocy/mano-v1-enbrazo.jpeg',
        alt: 'Mano V1.0 Prototype Edition fitted on forearm with carbon-fiber socket',
      },
      img4: {
        src: '/assets/biocy/mano-v1-2.jpeg',
        alt: 'Palmar view of Mano V1.0 showing mechanical joints and BIOCY emblem',
      },
      img1: {
        src: '/assets/biocy/hero-alfa-v1.jpeg',
        alt: 'German Shepherd wearing the Alfa V1.0 canine prosthesis in Prototype Violet',
      },
      img2: {
        src: '/assets/biocy/alfa-v1-labrador.jpeg',
        alt: 'Alfa V1.0 Prototype Violet fitted on a Labrador',
      },
      heroWide: {
        src: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
        alt: 'Mano V1.0 Black / Grey Edition with carbon-fiber socket',
      },
    },
  },
  credibility: {
    badgeTop: 'Founded in 2019',
    badgeBottom: 'Multidisciplinary Engineering · Colombia',
    headingPrefix: 'Built by those who believe in ',
    headingAccent: 'another future',
    subtitle:
      'We unite engineering, medicine, biomedicine, electronics, and industrial design to advance step by step toward transformative solutions.',
    cards: [
      {
        image: '/assets/biocy/ing-sara.jpeg',
        imageAlt: 'Ing. Sara Eraso — Direction & Vision at BIOCY Corporation',
        imageFit: 'contain' as const,
        objectPosition: 'center bottom',
        tag: 'Brand Vision',
        quote:
          '“Our 2030 goal is clear: establish ourselves as leaders in cutting-edge bionics that redefine mobility for both people and animals.”',
        name: 'Ing. Sara Eraso',
        role: 'Direction & Vision · BIOCY Corp',
      },
      {
        image: '/assets/biocy/ing-sara.jpeg',
        imageAlt: 'Ing. Sara Eraso — Prototype Engineering & Design at BIOCY Corporation',
        imageFit: 'contain' as const,
        objectPosition: 'center bottom',
        tag: 'Engineering & Design',
        quote:
          '“Every joint in Mano V1.0 and every curve of Alfa V1.0 is shaped by real-world testing in ergonomics, durability, and accessibility.”',
        name: 'Ing. Sara Eraso',
        role: 'Prototype Engineering & Design · BIOCY Corp',
      },
      {
        image: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
        imageAlt: 'Clinical approach and veterinary biomechanical validation',
        imageFit: 'cover' as const,
        objectPosition: 'center center',
        tag: 'Clinical & Veterinary Focus',
        quote:
          '“Transparent development alongside specialists enables responsible, functional devices engineered for everyday well-being.”',
        name: 'Amperi Solutions',
        role: 'Biomechanical Validation & Well-being',
      },
    ],
  },
  blog: {
    heading: 'BIOCY Insights',
    subtitle:
      'Prototyping milestones, biomechanical design notes, and updates on Alfa V1.0, Mano V1.0, and our 2030 roadmap.',
    ctaLabel: 'View more',
    ctaHref: 'https://www.instagram.com/biocy_corp',
    featured: {
      category: 'Alfa V1.0',
      date: 'Dec 2026',
      title: 'How blade geometry absorbs impact on every stride in Alfa V1.0',
      image: '/assets/biocy/alfa-v1-labrador.jpeg',
      href: '#alfa-v1',
    },
    secondary: [
      {
        category: 'Mano V1.0',
        date: 'Dec 2026',
        title: 'Anatomy of Mano V1.0: joints, carbon socket, and ergonomics',
        image: '/assets/biocy/mano-v1-2.jpeg',
        href: '#mano-v1',
      },
      {
        category: 'Story',
        date: 'Nov 2026',
        title: 'From a 2019 notebook to our 2030 bionic vision',
        image: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
        href: '#mision',
      },
    ],
  },
  faq: {
    headingPrefix: 'Fewer doubts. ',
    headingAccent: 'More future.',
    subtitle:
      'Transparent answers about our active prototypes and how the Alfa V1.0 and Mano V1.0 pre-order works.',
    badgeText: 'FAQ',
    sideImage: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
    sideImageAlt: 'Mano V1.0 Black / Grey Edition fitted on forearm with carbon-fiber socket',
    items: [
      {
        q: 'What is BIOCY Corporation?',
        a: 'We are a multidisciplinary company founded in Colombia in 2019 focused on building accessible bionic prostheses and assistive devices for humans and animals.',
      },
      {
        q: 'What does it mean that Alfa V1.0 and Mano V1.0 are open for pre-order?',
        a: 'Both devices are active prototypes in development. Pre-ordering reserves your spot in our first pilot production batch, grants direct progress updates, and includes you in the custom fitting process.',
      },
      {
        q: 'Are the prostheses custom-fitted to each user or pet?',
        a: 'Yes. Every unit requires a measurement assessment to fabricate a custom ergonomic socket that fits comfortably and securely.',
      },
      {
        q: 'Should I consult a doctor or veterinarian before using a prosthesis?',
        a: 'Always. Our devices are in the prototyping phase, and fitting must be guided by an orthopedic veterinarian or licensed healthcare specialist as appropriate.',
      },
      {
        q: 'What materials are used in Alfa V1.0 and Mano V1.0?',
        a: 'They combine lightweight carbon-fiber sockets, precision metal connectors, and high-strength technical polymers engineered for comfort and durability.',
      },
      {
        q: 'Which finishes are available in the first pilot batch?',
        a: 'Alfa V1.0 can be reserved in Prototype Violet or Technical Grey / Black; Mano V1.0 is available in Prototype Edition (purple/green/lilac) and Black / Grey Edition.',
      },
      {
        q: 'Do you ship outside Colombia?',
        a: 'Initial pilot deliveries and hands-on technical fitting begin primarily in Colombia, with international expansion planned as production batches scale.',
      },
      {
        q: 'How can I ask questions or partner with BIOCY?',
        a: 'Reach out directly through our pre-order reservation form or follow weekly engineering updates on Instagram and Threads at @biocy_corp.',
      },
    ],
  },
  footer: {
    companyHeading: 'BIOCY Corp',
    preorderHeading: 'Pre-Order',
    companyLinks: [
      { label: 'Home', href: '#inicio' },
      { label: 'Alfa V1.0', href: '#alfa-v1' },
      { label: 'Mano V1.0', href: '#mano-v1' },
      { label: 'About', href: '#mision' },
      { label: 'Insights', href: '#insights' },
    ],
    legalLinks: [
      { label: 'Pre-Order Terms', href: '#faq' },
      { label: 'Clinical Guidance', href: '#faq' },
      { label: 'FAQ', href: '#faq' },
    ],
    socials: [
      { name: 'Instagram', handle: '@biocy_corp', href: 'https://www.instagram.com/biocy_corp' },
      { name: 'Threads', handle: '@biocy_corp', href: 'https://www.threads.net/@biocy_corp' },
    ],
  },
  modal: {
    previewAria: 'Selected prototype preview',
    batchLabel: 'PILOT BATCH 01 · CO',
    kicker: 'BIOCY CORP · V1.0 PRE-ORDER',
    title: 'Reserve Pre-Order',
    closeAria: 'Close reservation form',
    step1: '01 / PROTOTYPE',
    step2: '02 / FINISH',
    step3: '03 / RESERVATION',
    selectProtoAria: 'Select prototype',
    selectFinishAria: 'Finish / Edition',
    nameLabel: 'Full name',
    namePlaceholder: 'Your name',
    phoneLabel: 'WhatsApp / Phone',
    phonePlaceholder: '+57 300 000 0000',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@email.com',
    notesLabel: 'City & notes (optional)',
    notesPlaceholder: 'City, size, or clinical context...',
    disclaimer:
      'Active prototype in development. Fitting requires prior medical or orthopedic veterinary evaluation.',
    consentLabel:
      'I authorize BIOCY Corporation to process my personal data under Colombia Law 1581 of 2012 (Habeas Data) to manage this pre-order.',
    submitPrefix: 'Confirm reservation for',
    submittingLabel: 'Submitting reservation...',
    errorGeneric:
      'We could not record your reservation right now. Please try again or reach out via @biocy_corp.',
    successTag: 'REQUEST RECEIVED · BATCH 01',
    successGreetingPrefix: 'Thank you,',
    successGreetingFallback: 'for trusting BIOCY',
    successBodyPrefix: 'We recorded your reservation request for',
    successBodyIn: 'in',
    successBodySuffix:
      'Our engineering team will reach out to coordinate measurement assessment and clinical/veterinary guidance.',
    successFollow: 'Weekly updates:',
    successBack: 'Back to site',
    specs: {
      'alfa-v1': {
        code: 'SPEC // ALFA-V1',
        category: 'Canine front-leg prosthesis · Blade',
        spec: 'Carbon-fiber socket · Dynamic impact absorption',
        editions: [
          {
            label: 'Prototype Violet',
            shortLabel: 'Prototype Violet',
            previewAlt: 'Alfa V1.0 in Prototype Violet finish',
          },
          {
            label: 'Technical Grey / Black',
            shortLabel: 'Technical Grey / Black',
            previewAlt: 'Alfa V1.0 in Technical Grey / Black finish',
          },
        ],
      },
      'mano-v1': {
        code: 'SPEC // MANO-V1',
        category: 'Human bionics · Independent articulation',
        spec: 'Carbon-fiber socket · Articulated fingers & thumb',
        editions: [
          {
            label: 'Prototype Edition (Purple / Green / Lilac)',
            shortLabel: 'Prototype Edition',
            previewAlt: 'Mano V1.0 Prototype Edition with BIOCY emblem',
          },
          {
            label: 'Black / Grey Edition',
            shortLabel: 'Black / Grey',
            previewAlt: 'Mano V1.0 Black / Grey Edition in carbon fiber',
          },
        ],
      },
    },
  },
};

export const siteContentByLang: Record<Language, SiteContent> = {
  es: esContent,
  en: enContent,
};

export const siteContent = esContent;
