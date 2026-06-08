export const servicesData = [
  {
    id: 'full-planning',
    title: 'Full Wedding Planning',
    icon: 'Sparkles',
    desc: 'End-to-end orchestration of your celebration. From conceptual design and budgeting to complete vendor curation and day-of execution, we craft every detail seamlessly.'
  },
  {
    id: 'destination-weddings',
    title: 'Destination Weddings',
    icon: 'Globe',
    desc: 'Uniting travel logistics with luxury events. We specialize in coordinating global weddings in Udaipur, Bali, Dubai, and beyond, ensuring a stress-free experience for you and your guests.'
  },
  {
    id: 'venue-selection',
    title: 'Venue Selection',
    icon: 'Map',
    desc: 'Finding the canvas for your love story. We leverage our exclusive access to palaces, private islands, and historical estates to match your aesthetic and guest list perfectly.'
  },
  {
    id: 'wedding-decoration',
    title: 'Floral & Decor Design',
    icon: 'Flower',
    desc: 'Creating visual poetry. We design bespoke floral installations, custom tabletop styling, and atmospheric lighting that reflect your personal love story and captivate your guests.'
  },
  {
    id: 'photo-video',
    title: 'Photography & Cinema',
    icon: 'Camera',
    desc: 'Curation of elite visual storytellers. We match you with world-class fine-art photographers and cinematographers who capture the raw emotion and editorial beauty of your day.'
  },
  {
    id: 'catering-management',
    title: 'Catering Design & Management',
    icon: 'UtensilsCrossed',
    desc: 'An exquisite culinary journey. We coordinate menu design, premium tastings, and mixology pairings with award-winning culinary teams, transforming dining into an art form.'
  },
  {
    id: 'guest-management',
    title: 'Bespoke Guest Concierge',
    icon: 'Users',
    desc: 'Seamless hospitality for your loved ones. We manage travel coordinates, premium hotel blocks, custom welcome gifts, and interactive local itineraries.'
  },
  {
    id: 'bridal-styling',
    title: 'Bridal & Trousseau Styling',
    icon: 'Heart',
    desc: 'Defining your signature wedding style. Our team coordinates personal consultations with high-end designers, accessory sourcing, and professional beauty trials.'
  }
];

export const trustStats = [
  { value: '180+', label: 'Bespoke Weddings' },
  { value: '12+', label: 'Years of Experience' },
  { value: '300+', label: 'Happy Couples' },
  { value: '15+', label: 'Global Destinations' }
];

export const weddingsData = [
  {
    id: 1,
    couple: 'Elena & Marcus',
    title: 'Minimalist Coastal Elegance in Uluwatu',
    category: 'Beach',
    location: 'Alila Villas, Uluwatu, Bali',
    date: 'May 12, 2025',
    image: '/images/elena_marcus_main.png',
    detailImages: [
      '/images/elena_marcus_det1.png',
      '/images/elena_marcus_det2.png',
      '/images/dest_goa.png'
    ],
    overview: 'Elena and Marcus envisioned a celebration that felt organic, quiet, and deeply sophisticated. Overlooking the Indian Ocean, we designed a minimalist cliffside ceremony featuring asymmetrical white floral structures, sandstone details, and custom linen table runners. The event blended seamlessly into the Balinese volcanic cliffs, transitioning to an open-air candlelit reception under the stars.',
    theme: 'Coastal Minimalist',
    guestCount: 120,
    budget: '$180,000',
    testimonial: '“L\'Aura didn\'t just plan a wedding; they designed a feeling. The transition of day into night on the cliffs of Uluwatu felt like poetry. Our guests are still talking about the ambient warmth and precise organization.”'
  },
  {
    id: 2,
    couple: 'Aanya & Kabir',
    title: 'Royal Heritage Opulence in Jaipur',
    category: 'Palace',
    location: 'Rambagh Palace, Jaipur, India',
    date: 'November 28, 2025',
    image: '/images/dest_udaipur.png',
    detailImages: [
      '/images/dest_jaipur.png',
      '/images/aanya_kabir_det2.png',
      '/images/aanya_kabir_det3.png'
    ],
    overview: 'A traditional royal wedding set in the Pink City of Jaipur. Reflecting India\'s rich craft heritage, we curated three days of celebrations starting with a traditional Mehendi in the palace gardens filled with fresh marigolds, followed by a regal Sufi night under custom gold-embroidered tents, and ending with a traditional ceremony featuring thousands of roses and custom brass art installations.',
    theme: 'Imperial Rajputana Heritage',
    guestCount: 450,
    budget: '$450,000',
    testimonial: '“L\'Aura brought our dreams to life with historical integrity and extreme luxury. Every guest felt like royalty. They coordinated the complex timeline across three venues without a single setback.”'
  },
  {
    id: 3,
    couple: 'Sophia & Dev',
    title: 'Enchanted Forest Romance in Lake Como',
    category: 'Garden',
    location: 'Villa d\'Este, Lake Como, Italy',
    date: 'September 08, 2025',
    image: '/images/sophia_dev_main.png',
    detailImages: [
      '/images/sophia_dev_det1.png',
      '/images/about_founder.png',
      '/images/sophia_dev_det3.png'
    ],
    overview: 'Sophia and Dev wanted a romantic, lush garden wedding that felt like an enchanted forest. Nestled along the shores of Lake Como, the historic gardens of Villa d\'Este were transformed using towering moss-laden branch arches, warm fairy lighting, and crystal chandeliers suspended from ancient oaks. A live harp quartet set the tone for this deeply romantic fairytale wedding.',
    theme: 'Botanical Couture',
    guestCount: 95,
    budget: '$220,000',
    testimonial: '“It was like stepping into an editorial magazine. The floral design was breathtaking, and the level of service was flawless. The team at L\'Aura curated the exact emotional atmosphere we wanted.”'
  }
];

export const destinationsData = [
  {
    id: 'udaipur',
    name: 'Udaipur',
    country: 'India',
    desc: 'The Venice of the East. Float on Lake Pichola in heritage palaces of marble and gold, surrounded by the Aravali Hills.',
    image: '/images/dest_udaipur.png'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    desc: 'A canvas of pink clay and royal history. Gather your loved ones in fortress ramparts, heritage estates, and majestic courtyards.',
    image: '/images/dest_jaipur.png'
  },
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    desc: 'Coastal luxury and Portuguese charm. Exchange vows on pristine white sands or in colonial church estates beneath swaying palms.',
    image: '/images/dest_goa.png'
  },
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    desc: 'Whispering palms and serene backwaters. Discover luxurious lake resorts and tropical garden weddings in God\'s Own Country.',
    image: '/images/dest_kerala.png'
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    desc: 'Sacred energy and breathtaking ocean vistas. Cliffside ceremonies in Uluwatu or tropical rainforest retreats in Ubud.',
    image: '/images/dest_bali.png'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    desc: 'Desert dunes meet ultra-modern luxury. Stunning desert resort skylines, lavish ballroom scales, and superyacht wedding parties.',
    image: '/images/dest_dubai.png'
  }
];

export const blogData = [
  {
    id: 1,
    title: 'The Art of Curating a Palace Wedding: A Designer’s Guide',
    excerpt: 'How to harmonize modern luxury design with centuries-old architecture when planning weddings in historic Indian palaces.',
    category: 'Venues',
    date: 'June 01, 2026',
    readTime: '6 min read',
    image: '/images/dest_udaipur.png',
    content: `
      Planning a wedding in a historic palace is less about creating decoration and more about engaging in an architectural dialogue. The pink sandstone of Jaipur, the floating white marble of Udaipur, the intricate jali screens of Jodhpur—these structures hold stories, colors, and a presence that cannot be ignored.

      ### 1. Work With the Palette, Not Against It
      A common mistake is selecting a wedding color palette that clashes with the venue’s existing tones. Palaces are rarely blank canvases; they are adorned with frescoes, mirrors (Thikri work), and colored glass. Instead of imposing bright, synthetic shades, draw inspiration from the palace itself. Warm terracottas, ivory, dusty rose, and muted gold accent the stone and plasterwork.

      ### 2. Respect the Spatial Scale
      Palace courtyards are often vast, while indoor chambers can feel intimate. Scale is everything. Tall floral installations, custom arches that align with historical doorways, and tiered seating layouts help frame the space. In massive courtyards, lighting becomes the structural element—suspended lanterns, rows of oil lamps, and mapped uplighting can define the boundaries of the celebration.

      ### 3. Incorporate Heritage Craft
      A premium agency always prioritizes local craft over generic event rental properties. Use local fabrics (like hand-blocked cottons and silk brocades) for tablecloths, and custom brass vessels for floral displays. Hire local artisans to paint welcoming thresholds (Rangoli) or weave fresh local jasmine and marigolds into custom installations. It honors the destination and enriches the sensory experience.
    `
  },
  {
    id: 2,
    title: 'Understated Luxury: Balancing Bridal Heritage with Contemporary Style',
    excerpt: 'Navigating the delicate intersection of ancestral family bridal heirlooms and sleek, modern bridal fashion.',
    category: 'Bridal Inspiration',
    date: 'May 18, 2026',
    readTime: '4 min read',
    image: '/images/aanya_kabir_det2.png',
    content: `
      Modern brides are increasingly seeking the middle ground between honoring heritage and expressing personal, contemporary style. A bridal aesthetic does not have to be over-embellished to feel luxurious; in fact, the most memorable bridal styles rely on restraint, clean lines, and focal heirlooms.

      ### The Power of Single Statement Pieces
      Instead of layering heavy necklaces, cuffs, and waistbands, select one standout piece to anchor your look. If you are wearing an ancestral choker set in uncut diamonds (Polki), keep the rest of your jewelry minimal. Let the history of the jewelry breathe rather than compete with a busy dress or heavy embroidery.

      ### Sleek Silhouettes & Fine Textiles
      Opt for garments that focus on drape and textile weight over heavy beading. A handwoven raw silk lehenga in pure ivory or a structured column gown in heavy crêpe satin holds its own shape, presenting a modern, editorial silhouette.

      ### Hair & Makeup Restraint
      A fresh, dewy complexion, a simple chignon, and a subtle wash of color on the lids create a timeless portrait. It ensures that the bride looks like herself—luminous, elegant, and entirely at ease.
    `
  },
  {
    id: 3,
    title: 'Designing the Perfect Outdoor Tablescape: Essential Elements',
    excerpt: 'An editorial analysis of linens, glassware, candlelight, and floral heights for premium al fresco wedding dining.',
    category: 'Wedding Trends',
    date: 'April 29, 2026',
    readTime: '5 min read',
    image: '/images/sophia_dev_det3.png',
    content: `
      An al fresco reception dinner is one of the most intimate moments of a wedding. When the sun sets and candlelight flickers, the dining table becomes a private theater of conversation. Designing a premium tablescape requires an understanding of materials, heights, and tactile engagement.

      ### 1. The Foundation: Premium Linens
      Avoid synthetic polyester fabrics at all costs. The touch of a table is immediate. Choose heavy-weight Belgian linen, organic cotton, or wild silk in neutral tones (off-white, oatmeal, or soft clay). The texture should be soft, slightly slubbed, and hang elegantly to the floor.

      ### 2. The Golden Ratio of Floral Heights
      Nothing disrupts a dinner more than guests having to peer around giant bouquets to talk. Keep florals either extremely low (under 8 inches, styled in low ceramic bowls or bud vases) or elevated on slender custom iron pillars (above 20 inches) that do not block eye levels.

      ### 3. Glassware & Metal Finishes
      Mix textures to catch the light. Hand-blown glassware adds an organic touch, while gold-rimmed crystal reflects candlelight with high clarity. Combine matte cutlery (like brushed brass or blackened steel) with textured plates for a modern, handcrafted look.
    `
  }
];

export const faqData = [
  {
    id: 'faq-1',
    question: 'How early should we begin planning our destination wedding?',
    answer: 'For premium destination weddings, we recommend beginning the planning process 9 to 12 months in advance. This timeline guarantees access to top-tier venues (which often book out a year ahead) and allows your international guests ample notice for travel planning, visa scheduling, and flight arrangements.'
  },
  {
    id: 'faq-2',
    question: 'Do you manage vendor communications and logistics directly?',
    answer: 'Yes. We act as the sole point of contact for all vendors. We curate custom selections based on your vision, negotiate luxury contracts, manage payments, and oversee all logistical timelines. This ensures that you only have to make design decisions, leaving the technical management to us.'
  },
  {
    id: 'faq-3',
    question: 'How do you handle wedding day design and styling customization?',
    answer: 'We treat design as an architectural process. We create visual moodboards, custom 3D spatial layouts, and color swatches. Prior to the wedding day, we coordinate complete table mock-ups, custom mock lighting panels, and floral samples, ensuring that the execution perfectly matches the blueprint.'
  },
  {
    id: 'faq-4',
    question: 'Can you assist with guest travel coordinates and hotel blocks?',
    answer: 'Absolutely. Our dedicated guest concierge services coordinate and secure premium hotel room blocks, arrange private chauffeur transfers, handle dietary requests, and design custom local itineraries (tours, brunches, welcome dinners) for your guests.'
  },
  {
    id: 'faq-5',
    question: 'What is the standard payment terms and planning fee structure?',
    answer: 'We work on a transparent hybrid fee structure consisting of a flat planning fee combined with a design percentage, depending on the scale and complexity of the wedding. All vendor invoices are direct and un-marked, ensuring absolute financial integrity and zero kickbacks.'
  }
];
