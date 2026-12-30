import type { SiteCmsData } from './cmsTypes';

export const DEFAULT_IMAGES = {
  hero: '/src/assets/images/science_city_hero_1798614500845.jpg',
  spaceTheatre: '/src/assets/images/space_theatre_dome_1798614502079.jpg',
  dynamotion: '/src/assets/images/dynamotion_hall_1798614503183.jpg',
  evolution: '/src/assets/images/evolution_dinosaurs_1798614503206.jpg',
  maritime: '/src/assets/images/exploration_maritime_1798614503534.jpg',
  sciencePark: '/src/assets/images/science_park_tech_1798614503387.jpg',
} as const;

export const DEFAULT_THEME = {
  primaryColor: '#D4AF37',
  secondaryColor: '#2E1D5E',
  backgroundColor: '#05070F',
  headerColor: '#05070F',
  footerColor: '#04060D',
  buttonColor: '#D4AF37',
  buttonTextColor: '#060811',
  textColor: '#F5F3EE',
  headingColor: '#F8F6F0',
  navColor: '#C8CFE0',
  cardBgColor: '#0D1328',
} as const;

export const DEFAULT_TYPOGRAPHY = {
  fontFamily: 'Manrope' as const,
  headingFont: 'Cinzel' as const,
  paragraphFont: 'Manrope' as const,
  baseFontSize: 16,
  headingWeight: 500 as const,
  bodyWeight: 400 as const,
  textAlign: 'left' as const,
  lineSpacing: 1.65,
  headingStyle: 'normal' as const,
};

export const DEFAULT_CMS_DATA: SiteCmsData = {
  brandName: 'SCIENCE CITY KOLKATA',
  hero: {
    kicker: 'Kolkata · West Bengal · India',
    heading: 'Welcome to Science City Kolkata',
    subtitle: 'Explore Science, Discover Innovation, Experience the Future.',
    primaryCtaText: 'Explore Now',
    secondaryCtaText: 'Discover More',
    backgroundImage: DEFAULT_IMAGES.hero,
    stats: [
      {
        value: '1997',
        label: 'Year Inaugurated',
        detail: 'Opened 1 July 1997 in Kolkata',
      },
      {
        value: '8',
        label: 'Signature Experiences',
        detail: 'Curated indoor & outdoor zones',
      },
      {
        value: 'NCSM',
        label: 'Institutional Steward',
        detail: 'National Council of Science Museums',
      },
      {
        value: '360°',
        label: 'Full-Dome Immersion',
        detail: 'Space Theatre cosmic cinema',
      },
    ],
  },
  intro: {
    kicker: 'A Landmark of Inquiry',
    heading: 'Where Wonder Meets Scientific Discovery',
    body1:
      'Standing along J.B.S. Haldane Avenue in eastern Kolkata, Science City transforms complex ideas in astronomy, physics, natural history, and maritime engineering into unforgettable spatial experiences. Developed under the National Council of Science Museums, it welcomes families, students, educators, and travelers into a world built around curiosity.',
    body2:
      'Whether gazing upward beneath the Space Theatre’s sweeping dome, experimenting inside Dynamotion Hall, or strolling beside sunlit equatorial sculptures in the Science Park, every corner invites hands-on wonder.',
    ctaText: 'Read Our History & Mission',
    image: DEFAULT_IMAGES.spaceTheatre,
  },
  closingCta: {
    heading: 'Ready to Begin Your Discovery?',
    subtitle:
      'Explore eight distinctive galleries, plan your route across the campus, or reach out with questions about group and educational visits.',
    primaryCtaText: 'Browse Attractions',
    secondaryCtaText: 'Contact Us',
  },
  about: {
    kicker: 'Institutional Heritage',
    heading: 'About Science City Kolkata',
    subtitle:
      'Built to ignite wonder across generations, Science City Kolkata stands as one of India’s most celebrated public destinations for experiential science, astronomy, and innovation.',
    bannerImage: DEFAULT_IMAGES.dynamotion,
    historyTitle: 'History & Founding Purpose',
    historyLead:
      'Inaugurated on 1 July 1997 along J.B.S. Haldane Avenue in Kolkata, Science City was conceived under the National Council of Science Museums (NCSM) as a bold civic platform where scientific concepts step off the printed page and into living architecture. Over the years, its signature domes, interactive halls, and verdant outdoor park have shaped a cultural landmark uniting education and memorable public experience.',
    historyBody2:
      'Rather than presenting knowledge behind silent glass cases, every gallery encourages visitors to observe, touch, test, and question. From cosmic projection beneath the Space Theatre to historic shipbuilding inside the Maritime Centre, Science City bridges ancient curiosity with twenty-first-century engineering.',
    sideImage: DEFAULT_IMAGES.maritime,
    missionTitle: 'Our Mission',
    missionText:
      'To popularize science and cultivate an enduring spirit of inquiry by creating captivating, accessible, and scientifically accurate exhibitions, demonstrations, and learning environments for people of every background.',
    visionTitle: 'Our Vision',
    visionText:
      'To stand as a world-class cultural and educational beacon in eastern India — nurturing future scientists, informed citizens, and lifelong learners prepared to shape a thoughtful, sustainable future.',
    timeline: [
      {
        year: '1997',
        title: 'Inauguration on J.B.S. Haldane Avenue',
        description:
          'Science City Kolkata opened on 1 July 1997, developed under the National Council of Science Museums to create an inspiring public landmark for interactive science education in eastern India.',
      },
      {
        year: 'Early Era',
        title: 'Expansion of Signature Halls',
        description:
          'Flagship experiences including the Space Theatre, Dynamotion Hall, Maritime Centre, and landscaped Science Park established a multi-sensory approach to learning beyond textbooks.',
      },
      {
        year: 'Modern Era',
        title: 'Science Exploration & Deep Immersion',
        description:
          'Additions such as the Science Exploration Hall broadened coverage of Earth systems, evolution, and modern technology — uniting historical perspective with contemporary innovation.',
      },
      {
        year: 'Looking Ahead',
        title: 'Inspiring Future Innovators',
        description:
          'Continuing its mission as a bridge between society and scientific inquiry, Science City welcomes generations of students, families, and researchers to question, experiment, and imagine.',
      },
    ],
    whyKicker: 'Why Visitors Explore',
    innovationHeading: 'Scientific Learning & Innovation',
    innovationImage: DEFAULT_IMAGES.sciencePark,
    educationTitle: 'Educational Importance',
    educationText:
      'Transforms school physics, biology, geography, and astronomy into tactile experiences that stay memorable long after a classroom lecture.',
    innovationTitle: 'Innovation Mindset',
    innovationText:
      'Encourages critical reasoning, observation, and creative problem solving through interactive apparatus and live educator demonstrations.',
  },
  attractions: [
    {
      id: 'space-theatre',
      index: '01',
      title: 'Space Theatre',
      subtitle: 'Full-Dome Astronomy & Cosmic Cinema',
      category: 'Space & Cinema',
      shortDescription:
        'Step beneath a sweeping hemispherical dome to journey through spiral galaxies, planetary systems, and the origins of the universe.',
      fullDescription:
        'Designed to surround the viewer completely, the Space Theatre transforms astronomy and natural science into a deeply immersive visual voyage. Beneath a precision-engineered inclined dome, audiences experience large-format cosmic projections and rich spatial acoustics that illuminate distant nebulae, orbital mechanics, and humanity’s exploration beyond Earth.',
      highlights: [
        'Full-dome planetary and deep-space visual projection',
        'Tiered amphitheatre seating angled for uninterrupted sightlines',
        'Curated science shows spanning cosmology, nature, and engineering',
        'Acoustic design engineered for clear narration and atmospheric depth',
      ],
      experienceDuration: 'Approx. 35–45 min per show (verify schedule)',
      audience: 'All ages · Families & School Groups',
      image: DEFAULT_IMAGES.spaceTheatre,
      featured: true,
    },
    {
      id: 'dynamotion-hall',
      index: '02',
      title: 'Dynamotion Hall',
      subtitle: 'Physics in Motion & Kinetic Discovery',
      category: 'Science Galleries',
      shortDescription:
        'An expansive pavilion dedicated to the beauty of classical physics, optical illusions, wave harmonics, and hands-on mechanical experiments.',
      fullDescription:
        'Dynamotion Hall invites curiosity through direct physical interaction. From monumental pendulums and fluid dynamics tables to precision optical chambers and electromagnetic demonstrations, the hall demystifies the laws that govern motion, light, sound, and energy in everyday life.',
      highlights: [
        'Hands-on exhibits demonstrating mechanics, optics, and acoustics',
        'Visual illusion chambers exploring human perception and symmetry',
        'Live science demonstrations staged by gallery educators',
        'Multi-level architectural gallery framing kinetic installations',
      ],
      experienceDuration: 'Approx. 60–90 min recommended',
      audience: 'Students, Families & Curious Minds',
      image: DEFAULT_IMAGES.dynamotion,
      featured: true,
    },
    {
      id: 'evolution-of-life',
      index: '03',
      title: 'Evolution of Life',
      subtitle: 'From Primordial Seas to Prehistoric Giants',
      category: 'Natural History',
      shortDescription:
        'Trace billions of years of biological transformation amid dramatic prehistoric dioramas, sculptural fossil skeletons, and ancient flora.',
      fullDescription:
        'Walk chronologically through Earth’s deep ecological chapters. Carefully staged habitats bring extinct eras into vivid spatial relief — highlighting how life diversified from microscopic marine organisms through towering Mesozoic reptiles to the rise of mammals and modern ecosystems.',
      highlights: [
        'Atmospheric prehistoric habitats with sculptural dinosaur models',
        'Sequential geological timeline illustrating planetary change',
        'Curatorial displays explaining adaptation, fossils, and biodiversity',
        'Dramatic directional lighting calibrated for calm observation',
      ],
      experienceDuration: 'Approx. 45–60 min recommended',
      audience: 'All ages · Natural History Enthusiasts',
      image: DEFAULT_IMAGES.evolution,
      featured: true,
    },
    {
      id: 'science-exploration-hall',
      index: '04',
      title: 'Science Exploration Hall',
      subtitle: 'Emerging Frontiers & Human Innovation',
      category: 'Science Galleries',
      shortDescription:
        'A contemporary wing surveying pivotal chapters in science, earth systems, emerging technologies, and human ingenuity across centuries.',
      fullDescription:
        'Crafted as a multi-theme interpretive hub, the Science Exploration Hall bridges foundational discovery with modern research. Thematic bays guide guests from early civilizational tools and astronomical instruments to contemporary breakthroughs in robotics, genomics, and sustainable energy.',
      highlights: [
        'Thematic bays dedicated to Earth systems and human evolution',
        'Panoramic visual storytelling on milestone scientific discoveries',
        'Interactive inquiry stations built for collaborative learning',
        'Highlights connecting historical craft with futuristic engineering',
      ],
      experienceDuration: 'Approx. 60–75 min recommended',
      audience: 'Teens, Educators & Lifelong Learners',
      artworkVariant: 'exploration',
      featured: true,
    },
    {
      id: 'maritime-centre',
      index: '05',
      title: 'Maritime Centre',
      subtitle: 'Navigation, Shipbuilding & Oceanic Heritage',
      category: 'Science Galleries',
      shortDescription:
        'Discover the craft of celestial navigation, intricate vessel architecture, and the enduring maritime history linking Bengal to the wider world.',
      fullDescription:
        'Set within a quiet architectural gallery, the Maritime Centre illuminates humanity’s long dialogue with the sea. Visitors examine precision ship cross-sections, historic navigational instruments, and oceanography displays tracing how wind, currents, and geometry opened global trade corridors.',
      highlights: [
        'Detailed scale models and cutaway naval architecture displays',
        'Historic navigational globes, compasses, and cartographic heritage',
        'Exhibits explaining buoyancy, propulsion, and port engineering',
        'Contextual storytelling on India’s maritime traditions',
      ],
      experienceDuration: 'Approx. 40–50 min recommended',
      audience: 'History Lovers, Families & Students',
      image: DEFAULT_IMAGES.maritime,
      featured: true,
    },
    {
      id: '3d-science-experiences',
      index: '06',
      title: '3D Science Experiences',
      subtitle: 'Stereoscopic Visual Storytelling',
      category: 'Space & Cinema',
      shortDescription:
        'Experience depth-layered stereoscopic screenings where molecular architectures, deep ocean reefs, and planetary landscapes leap into focus.',
      fullDescription:
        'Combining crisp binocular projection with calibrated auditorium acoustics, 3D Science Experiences transform complex spatial ideas into vivid sensory encounters. Guests observe intricate biological structures, geological formations, and engineering marvels with remarkable depth perception.',
      highlights: [
        'High-contrast stereoscopic visual presentations',
        'Rotating educational film slate suited to diverse age groups',
        'Comfortable viewing environment engineered for visual clarity',
        'Ideal companion experience alongside the Space Theatre',
      ],
      experienceDuration: 'Approx. 15–25 min per screening (verify)',
      audience: 'Families, Children & School Groups',
      artworkVariant: 'stereoscopic',
    },
    {
      id: 'science-park',
      index: '07',
      title: 'Science Park',
      subtitle: 'Open-Air Botanical Discovery Promenade',
      category: 'Outdoor & Interactive',
      shortDescription:
        'Stroll beside reflecting pools, manicured gardens, and monumental outdoor physics sculptures demonstrating optics, gravity, and solar time.',
      fullDescription:
        'Extending scientific inquiry into the open sky, the Science Park weaves interactive exhibits directly through landscaped walkways and tranquil greenery. Sunlight powers colossal sundials, breezes drive kinetic installations, and serene outdoor spaces invite unhurried reflection at golden hour.',
      highlights: [
        'Monumental outdoor sculptures exploring mechanics and astronomy',
        'Botanical pathways pairing ecology with playful discovery',
        'Reflecting water features and calm shaded seating courts',
        'Open-air perspective suited for families and photographers',
      ],
      experienceDuration: 'Approx. 45–60 min recommended',
      audience: 'All ages · Photographers & Families',
      image: DEFAULT_IMAGES.sciencePark,
      featured: true,
    },
    {
      id: 'interactive-exhibitions',
      index: '08',
      title: 'Interactive Exhibitions',
      subtitle: 'Rotating Curations & Live Inquiry Labs',
      category: 'Outdoor & Interactive',
      shortDescription:
        'Engage directly with rotating exhibitions, live workshops, and experimental apparatus celebrating physics, robotics, and sustainable futures.',
      fullDescription:
        'Science City’s spirit stays constantly renewed through curated seasonal exhibitions and participatory maker labs. Whether unpacking renewable energy networks, testing acoustic resonance, or joining educator-led workshops, visitors move from passive spectators to active investigators.',
      highlights: [
        'Seasonal thematic showcases across science and technology',
        'Educator-led experiments encouraging questions and discovery',
        'Dedicated activity zones designed for student curiosity',
        'Accessibility-minded layouts for collaborative group exploration',
      ],
      experienceDuration: 'Varies by active exhibition calendar',
      audience: 'Schools, Makers & Curious Visitors',
      artworkVariant: 'interactive',
    },
  ],
  gallery: [
    {
      id: 'gal-dome',
      figure: 'Fig. 01',
      title: 'Twilight Geodesic Pavilion',
      category: 'Architecture',
      caption:
        'Warm architectural uplighting reflects across tranquil evening pools beneath Kolkata’s indigo sky.',
      locationNote: 'Main Campus Exterior · Conceptual Visual',
      image: DEFAULT_IMAGES.hero,
    },
    {
      id: 'gal-space',
      figure: 'Fig. 02',
      title: 'Beneath the Spiral Galaxy',
      category: 'Space & Astronomy',
      caption:
        'Immersive full-dome celestial projections envelop audiences in deep-space starfields and nebulae.',
      locationNote: 'Space Theatre · Conceptual Visual',
      image: DEFAULT_IMAGES.spaceTheatre,
    },
    {
      id: 'gal-dynamotion',
      figure: 'Fig. 03',
      title: 'Pendulum & Harmonic Wave',
      category: 'Exhibitions',
      caption:
        'Kinetic brass mechanics and sculptural light installations illuminate the principles of motion.',
      locationNote: 'Dynamotion Hall · Conceptual Visual',
      image: DEFAULT_IMAGES.dynamotion,
    },
    {
      id: 'gal-evolution',
      figure: 'Fig. 04',
      title: 'Echoes of the Mesozoic',
      category: 'Prehistoric Models',
      caption:
        'Sculptural skeletal mounts and lifelike habitats trace millions of years of terrestrial evolution.',
      locationNote: 'Evolution of Life · Conceptual Visual',
      image: DEFAULT_IMAGES.evolution,
    },
    {
      id: 'gal-maritime',
      figure: 'Fig. 05',
      title: 'Celestial Globe & Naval Craft',
      category: 'Exhibitions',
      caption:
        'Precision brass instrumentation meets cutaway shipbuilding craftsmanship inside deep midnight galleries.',
      locationNote: 'Maritime Centre · Conceptual Visual',
      image: DEFAULT_IMAGES.maritime,
    },
    {
      id: 'gal-park',
      figure: 'Fig. 06',
      title: 'Equatorial Sundial Promenade',
      category: 'Innovation & Park',
      caption:
        'Sculptural outdoor installations and glowing discovery domes come alive during twilight hours.',
      locationNote: 'Science Park · Conceptual Visual',
      image: DEFAULT_IMAGES.sciencePark,
    },
  ],
  visitorInfo: {
    streetAddress: 'J.B.S. Haldane Avenue',
    city: 'Kolkata',
    state: 'West Bengal',
    country: 'India',
    fullAddress: 'Science City, J.B.S. Haldane Avenue, Kolkata, West Bengal, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Science+City+J.B.S.+Haldane+Avenue+Kolkata+West+Bengal+India',
    samplePhone: '+91 98765 43210',
    sampleEmail: 'info@sciencecitykolkata.example',
    whatsappNumber: '+91 98765 43210',
    sampleNotice:
      'Sample contact details shown for preview purposes — replace with verified official Science City Kolkata details before publishing.',
    hoursNotice:
      'Indicative schedule only. Official opening hours and maintenance closures change seasonally — verify official timings before planning or publishing.',
    ticketNotice:
      'Sample placeholder rates shown strictly for interface demonstration. Confirm verified official tariffs through authorized booking channels before publishing.',
    gettingThereTitle: 'Getting There',
    gettingThereBody:
      'Positioned prominently along Kolkata’s Eastern Metropolitan Bypass junction at J.B.S. Haldane Avenue, the campus is well connected by city buses, taxis, app-based cabs, and major road corridors from Park Circus, Salt Lake, and South Kolkata.',
    gettingThereNote:
      'Allow extra travel time during weekend afternoons and school holiday periods.',
    hours: [
      {
        day: 'Monday – Friday',
        hours: 'Verify official schedule (sample: 9:30 AM – 7:00 PM)',
        status: 'Sample',
      },
      {
        day: 'Saturday & Sunday',
        hours: 'Verify official schedule (sample: 9:30 AM – 7:30 PM)',
        status: 'Sample',
      },
      {
        day: 'Public Holidays',
        hours: 'Subject to official notification — check before travel',
        status: 'Verify',
      },
      {
        day: 'Special Dome Shows',
        hours: 'Fixed show slots — confirm at box office or official portal',
        status: 'Verify',
      },
    ],
    ticketOptions: [
      {
        id: 'general-campus',
        label: 'General Campus Entry (Sample)',
        description:
          'Access to core indoor galleries and open-air Science Park pathways.',
        samplePriceInr: 70,
      },
      {
        id: 'explorer-bundle',
        label: 'Explorer Combo Pass (Sample)',
        description:
          'Campus entry paired with Space Theatre and Science Exploration Hall.',
        samplePriceInr: 220,
      },
      {
        id: 'student-group',
        label: 'Student Educational Pass (Sample)',
        description:
          'Indicative concession pass format for verified student cohorts.',
        samplePriceInr: 110,
      },
    ],
  },
  contact: {
    heading: 'Contact Us',
    subtitle:
      'Reach out for visitor inquiries, educational group coordination, or general questions about Science City Kolkata.',
    formHeading: 'Send an Inquiry',
    formSubtitle:
      'Share your questions regarding visits, exhibitions, or educational cohorts.',
    footerTagline:
      'A landmark destination for scientific discovery, astronomical wonder, and interactive learning in Kolkata, West Bengal, India.',
    footerNote:
      'Sample contact, timing & tariff details must be verified before live publication.',
    newsletterHeading: 'Stay Informed on New Showcases',
    newsletterSubtitle:
      'Receive exhibition announcements, seasonal sky-theatre highlights, and educational program notes.',
    copyrightText: 'Science City Kolkata Showcase. All rights reserved.',
    socialLinks: {
      website: '',
      instagram: '',
      youtube: '',
      share: '',
    },
  },
  faqs: [
    {
      id: 'faq-location',
      question: 'Where is Science City Kolkata located?',
      answer:
        'Science City is situated on J.B.S. Haldane Avenue in Kolkata, West Bengal, India, near the Eastern Metropolitan Bypass corridor and easily accessible by road from central and southern Kolkata.',
    },
    {
      id: 'faq-hours',
      question: 'Are the opening hours and ticket prices listed here official?',
      answer:
        'No. To ensure accuracy, all sample timings, contact placeholders, and indicative ticket estimates on this preview site are clearly marked as samples. Please verify official operating hours, show timings, and current tariffs directly through Science City Kolkata’s authorized channels before visiting.',
    },
    {
      id: 'faq-duration',
      question: 'How much time should visitors set aside for a complete experience?',
      answer:
        'Most families and school groups enjoy spending 4 to 6 hours exploring the Space Theatre, Dynamotion Hall, Evolution of Life, Science Exploration Hall, Maritime Centre, and the outdoor Science Park at a comfortable pace.',
    },
    {
      id: 'faq-students',
      question: 'Is Science City suitable for school excursions and young children?',
      answer:
        'Yes. Galleries are thoughtfully structured for learners of all ages, pairing tactile demonstrations and dramatic visual storytelling that complement classroom curricula across physics, astronomy, biology, and environmental science.',
    },
    {
      id: 'faq-accessibility',
      question: 'What visitor comfort and accessibility provisions are available?',
      answer:
        'The campus features broad paved walkways, shaded garden benches, and modern gallery halls designed for family and group circulation. Visitors requiring specific mobility assistance are encouraged to confirm current services with the venue ahead of arrival.',
    },
  ],
  navigation: {
    homeLabel: 'Home',
    aboutLabel: 'About Us',
    attractionsLabel: 'Attractions',
    galleryLabel: 'Gallery',
    visitorInfoLabel: 'Visitor Info',
    contactLabel: 'Contact Us',
    ctaLabel: 'Book Tickets',
    adminFooterLabel: 'Admin Panel',
  },
  theme: { ...DEFAULT_THEME },
  typography: { ...DEFAULT_TYPOGRAPHY },
  layout: {
    sections: [
      { id: 'hero', label: 'Hero Banner', visible: true, backgroundOverride: '' },
      { id: 'stats', label: 'Statistics & Highlights', visible: true, backgroundOverride: '' },
      { id: 'intro', label: 'Quick Introduction', visible: true, backgroundOverride: '' },
      {
        id: 'featured-attractions',
        label: 'Featured Attractions',
        visible: true,
        backgroundOverride: '',
      },
      { id: 'gallery-preview', label: 'Gallery Preview', visible: true, backgroundOverride: '' },
      { id: 'visitor-snapshot', label: 'Visitor Snapshot', visible: true, backgroundOverride: '' },
      { id: 'faq', label: 'FAQ Section', visible: true, backgroundOverride: '' },
      { id: 'closing-cta', label: 'Closing Call to Action', visible: true, backgroundOverride: '' },
    ],
    buttonStyle: 'gold-gradient',
    footerStyle: 'standard',
    showSculpture3D: true,
  },
  seo: {
    siteTitle: 'Science City Kolkata – Explore Science, Innovation & the Future',
    metaDescription:
      'Discover Science City Kolkata on J.B.S. Haldane Avenue. Explore the Space Theatre, Dynamotion Hall, Evolution of Life, Maritime Centre, and Science Park.',
    ogTitle: 'Science City Kolkata – Explore Science, Innovation & the Future',
    ogDescription:
      'Discover Science City Kolkata on J.B.S. Haldane Avenue. Explore the Space Theatre, Dynamotion Hall, Evolution of Life, Maritime Centre, and Science Park.',
    keywords:
      'Science City Kolkata, Space Theatre, Dynamotion Hall, Evolution of Life, Maritime Centre, Science Park, Kolkata museum',
  },
};
