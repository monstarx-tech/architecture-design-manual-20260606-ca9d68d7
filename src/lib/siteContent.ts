export const siteContent = {
  brandName: 'Harborline Studio',
  tagline: 'Reviving waterfronts, one building at a time.',
  contactEmail: 'hello@harborlinestudio.com',
  location: 'Boston, MA',

  hero: {
    headline: 'Architecture at the water\'s edge.',
    subheadline: 'Harborline Studio transforms historic waterfront industrial buildings into resilient cultural and civic spaces—honoring working harbors while preparing them for rising tides.',
    primaryCta: 'Share your waterfront brief',
    secondaryCta: 'Explore our harbor work',
    image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&w=2400&h=1600&fit=crop'
  },

  signatureProjects: {
    title: 'Signature Waterfronts',
    projects: [
      {
        id: 'pier-27',
        name: 'Pier 27 Foundry → Maritime Arts Hall',
        originalUse: 'Shipbuilding Foundry',
        completionYear: 2023,
        floodDesignLevel: '9.2 ft above mean sea level',
        description: 'A 1920s steel foundry on Boston Harbor converted into a luminous arts venue. We preserved the original crane beams and brick walls while inserting a flood-resilient performance space that welcomes harbor breezes through operable glass walls.',
        image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&w=1600'
      },
      {
        id: 'drydock-grain',
        name: 'Drydock Grain Shed → Civic Forum',
        originalUse: 'Grain Storage',
        completionYear: 2022,
        floodDesignLevel: '11.5 ft above mean sea level',
        description: 'A 1940s timber-frame grain storage facility transformed into a 300-seat civic forum. The original hoisting equipment now suspends acoustic panels, while the floodable ground level hosts flexible community markets.',
        image: 'https://cdn.pixabay.com/photo/2016/11/18/15/58/industry-1835937_1280.jpg?auto=format&w=1600'
      },
      {
        id: 'coal-wharf',
        name: 'Coal Wharf Sheds → Harbor Market',
        originalUse: 'Coal Storage Sheds',
        completionYear: 2024,
        floodDesignLevel: '8.7 ft above mean sea level',
        description: 'Three dilapidated coal sheds along the Mystic River reimagined as a year-round public market. The design weaves between existing pilings, elevating vendor stalls above the flood line while keeping the industrial character intact.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&w=1600'
      }
    ]
  },

  philosophyProcess: {
    title: 'Why waterfronts',
    pullQuote: 'Every tide leaves a mark. We design with those marks, not against them.',
    descriptor: 'Harborline focuses exclusively on working waterfronts because these sites hold unique cultural memory and practical complexity. We bring deep fluency in marine engineering, historic preservation, and community engagement to every project.',
    accordionItems: [
      {
        id: 'stewardship',
        title: 'Stewardship',
        icon: 'LayeredBuilding',
        content: [
          'We treat historic industrial structures as cultural artifacts worth preserving. Original steel trusses, timber posts, and brick walls become part of the new program—visible reminders of the harbor\'s working past. Our team includes marine historians who document and catalog original features before any intervention.',
          'Rather than imposing a new aesthetic, we reinforce what\'s already there. New insertions are distinct but respectful, using durable materials that weather gracefully in maritime conditions. Every design decision is tested against the question: does this honor the building\'s original purpose?',
          'This approach yields spaces that feel authentic to longtime harbor workers while welcoming new communities. The patina of age becomes part of the architectural experience, not something to be covered up.'
        ]
      },
      {
        id: 'resilience',
        title: 'Resilience',
        icon: 'FloodLines',
        content: [
          'Our designs assume future flooding is inevitable. Instead of fighting water, we create spaces that can live with it. Mechanical systems are elevated above projected 2050 tide lines. Ground floors are designed to flood, dry, and recover quickly with minimal damage to finishes.',
          'We work with harbor engineers to model storm surge scenarios and design amphibious foundations where appropriate. Critical infrastructure runs through waterproof conduits; materials are selected for salt-air durability and rapid drying.',
          'This performance-first approach protects clients\' investments while ensuring public spaces remain operational even during extreme weather events. The result is architecture that gets stronger with each tide cycle.'
        ]
      },
      {
        id: 'public-life',
        title: 'Public Life',
        icon: 'Crowd',
        content: [
          'Waterfront buildings belong to everyone. Our charrette process brings together harbor workers, residents, and elected officials to reimagine these spaces as civic anchors. We host workshops inside the actual buildings, using their weathered walls as projection surfaces and their acoustics as inspiration.',
          'Public access is designed into every project—whether through ground-level markets, elevated promenades, or transparent facades that reveal activity inside. We program spaces for flexibility, allowing them to host everything from fish sales to art installations.',
          'The goal is to weave these industrial artifacts back into the fabric of daily life, creating places where communities gather, exchange, and shape their waterfront\'s future together.'
        ]
      }
    ],
    cta: 'Download Waterfront Redevelopment Brief'
  },

  visualGallery: {
    title: 'Process & Detail',
    images: [
      {
        id: 'panoramic-dock',
        src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef1f?auto=format&w=2400',
        caption: 'Existing pier pilings at low tide, Charlestown Marina',
        type: 'panorama'
      },
      {
        id: 'before-after',
        src: 'https://images.pexels.com/photos/288223/pexels-photo-288223.jpeg?auto=compress&w=1200',
        caption: 'Boarded warehouse facade before restoration, East Boston',
        type: 'slider'
      },
      {
        id: 'timber-stair',
        src: 'https://cdn.pixabay.com/photo/2016/11/21/16/55/stairs-1846649_1280.jpg?auto=format&w=1200',
        caption: 'Reclaimed timber stair with original rivets, Pier 27',
        type: 'detail'
      },
      {
        id: 'community-event',
        src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&w=1200',
        caption: 'Community market day in converted grain shed, East Boston',
        type: 'detail'
      },
      {
        id: 'flood-gate',
        src: 'https://cdn.pixabay.com/photo/2017/07/23/21/20/iron-gate-2532435_1280.jpg?auto=format&w=1200',
        caption: 'Removable flood barrier mock-up during testing',
        type: 'detail'
      },
      {
        id: 'night-market',
        src: 'https://images.pexels.com/photos/3051670/pexels-photo-3051670.jpeg?auto=compress&w=1200',
        caption: 'Harbor Market at dusk, Mystic River',
        type: 'detail'
      }
    ]
  },

  contextMapping: {
    title: 'Harborline Geography',
    backgroundMap: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&w=2400',
    vignettes: [
      {
        city: 'Boston Harbor',
        label: 'Fish Pier Hall → Community kitchen & market',
        history: 'Former fish processing hub since 1920s',
        role: 'Converted cold storage into public market and culinary education space',
        projectType: 'Adaptive reuse'
      },
      {
        city: 'Hudson River',
        label: 'Pier 12 → Riverfront arts warehouse',
        history: '1930s cold storage for dairy',
        role: 'Transformed into multi-level arts venue with floodable ground floor galleries',
        projectType: 'Mixed-use conversion'
      },
      {
        city: 'Great Lakes',
        label: 'Shipyard sheds → Maritime education campus',
        history: '1940s Great Lakes shipping repair facility',
        role: 'Comprehensive campus for maritime trades and vessel restoration programs',
        projectType: 'Campus masterplan'
      },
      {
        city: 'Providence Harbor',
        label: 'Tide Mill → Public event space',
        history: '1810s tidal power plant',
        role: 'Stabilized historic mill and installed elevated event pavilion',
        projectType: 'Historic preservation'
      }
    ],
    cta: 'Invite us to walk your waterfront'
  },

  credentialsInsight: {
    title: 'Credentials & Insight',
    memberships: [
      {
        name: 'American Institute of Architects',
        abbreviation: 'AIA',
        type: 'membership'
      },
      {
        name: 'Boston Preservation Alliance',
        type: 'membership'
      },
      {
        name: 'Climate Ready Boston',
        type: 'coalition'
      },
      {
        name: 'Massachusetts Maritime Heritage Trail',
        type: 'partnership'
      }
    ],
    awards: [
      { year: 2024, citation: 'Regional Adaptive Reuse Award', organization: 'AIA New England' },
      { year: 2023, citation: 'Excellence in Waterfront Design', organization: 'Boston Society of Architects' }
    ],
    insight: {
      title: 'Designing for the 2050 tide line',
      thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef1f?auto=format&w=800',
      paragraphs: [
        'By 2050, many Boston Harbor piers will experience regular flooding at levels previously considered 100-year events. Harborline Studio designs for this reality by treating water as a partner rather than an adversary.',
        'Recent projects demonstrate how amphibious foundations, elevated mechanical cores, and floodable ground programs can preserve historic character while meeting stringent new codes. The key is accepting that some spaces will get wet—and designing them to recover gracefully.',
        'This approach requires close collaboration with harbor engineers, marine biologists, and community stakeholders to understand not just the physical forces, but the cultural significance of rising waters. The result is waterfront architecture that feels inevitable, not defensive.'
      ],
      cta: 'Read the full insight'
    }
  },

  studioPeople: {
    title: 'At Work on the Water',
    founders: [
      {
        name: 'Rebecca Chen',
        role: 'Founding Principal',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&w=1200',
        bio: 'A licensed architect and coastal engineer, Rebecca founded Harborline Studio after a decade of designing marine infrastructure for ports along the Eastern Seaboard. She holds dual degrees in architecture and ocean engineering from MIT, and has logged over 2,000 hours on site walks through working harbors.',
        stats: {
          siteHours: '2,000+',
          charrettes: '150+',
          years: '12 years'
        }
      }
    ],
    team: {
      count: '8 professionals',
      disciplines: ['Architects', 'Preservationists', 'Marine Engineers', 'Community Liaisons'],
      workshops: 'All-team on-site charrettes every project phase'
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526092897a?auto=format&w=1200',
        caption: 'Team workshop in active warehouse, Charlestown'
      },
      {
        src: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&w=1200',
        caption: 'Night-time site visit with harbor master'
      },
      {
        src: 'https://cdn.pixabay.com/photo/2015/03/26/10/07/holding-691758_1280.jpg?auto=format&w=1200',
        caption: 'Tracing tide marks on original brickwork'
      }
    ],
    cta: 'Download studio profile'
  },

  contact: {
    title: 'Tell us about your waterfront building',
    subtitle: 'Ideal inquiries include site name, existing use, approximate age, known flood or tide history, and aspirations for new program.',
    formFields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        placeholder: 'Full name',
        required: true
      },
      {
        name: 'organization',
        label: 'Organization',
        type: 'text',
        placeholder: 'Municipality, agency, or company',
        required: true
      },
      {
        name: 'location',
        label: 'Waterfront location',
        type: 'text',
        placeholder: 'Pier name, address, or district',
        required: true
      },
      {
        name: 'buildingType',
        label: 'Existing building type',
        type: 'text',
        placeholder: 'e.g., 1920s warehouse, shipyard shed',
        required: false
      },
      {
        name: 'message',
        label: 'Message',
        type: 'textarea',
        placeholder: 'Describe your waterfront aspirations, known flood history, or preservation goals...',
        required: true
      }
    ],
    primaryCta: 'Send waterfront brief',
    responseTime: 'We typically respond within 2 business days',
    email: 'hello@harborlinestudio.com',
    location: 'Boston, MA',
    phone: '+1 (617) 555-0147'
  }
};