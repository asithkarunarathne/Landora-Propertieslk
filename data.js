/* Landora Properties Mock Database - Sri Lankan Rupees (LKR) version */

const AGENTS = [
  {
    id: 1,
    name: "Asith Karunarathne",
    role: "Owner",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200",
    phone: "0771981239",
    email: "infobusinessbyasi@gmail.com",
    rating: 5.0,
    socials: { facebook: "#", twitter: "#", linkedin: "#" }
  },
  {
    id: 2,
    name: "Ravindu Dineth",
    role: "Marketing Manager",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    phone: "0785165910",
    email: "infobusinessbyasi@gmail.com",
    rating: 4.9,
    socials: { facebook: "#", twitter: "#", linkedin: "#" }
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sir Richard Branson",
    role: "Estate Buyer",
    rating: 5,
    quote: "Landora Properties redefined transparency for us. Acquiring our coastal estate in Mirissa was seamless, thanks to their dedicated experts.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: 2,
    name: "Helena Rostova",
    role: "Penthouse Owner",
    rating: 5,
    quote: "Their valuation service is exceptionally precise. Selling our Colombo 07 duplex through Landora fetched us the premium market value.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: 3,
    name: "Dr. Arthur Pendelton",
    role: "Land Investor",
    rating: 5,
    quote: "Investing in development land can be complex. Ravindu and the team verified all surveys in Galle, proving that Landora holds integrity above all.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
  }
];

const BLOGS = [
  {
    id: 1,
    title: "Understanding Premium Land Investment in 2026",
    excerpt: "With urban sprawl accelerating, identifying key high-yield suburban parcels is the ultimate wealth builder. Here is what to look for.",
    content: "The landscape of real estate investment is undergoing a tectonic shift. As remote work establishes itself permanently, premium land parcels situated 30-50 miles outside major metropolitan cores are witnessing record demand. When evaluating vacant land, focus heavily on soil quality, utility access, zoning flexibility, and local municipal master plans. At Landora, we verify every listing to ensure developers and private buyers secure clean, high-potential assets.",
    date: "June 18, 2026",
    author: "Ravindu Dineth",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: 2,
    title: "Inside Modernist Architecture: Designing for Wellness",
    excerpt: "Explore how high-end villas integrate natural lighting, indoor plants, and flow-through ventilation to enhance living quality.",
    content: "Modern luxury is no longer just about square footage and marble countertops; it is about human wellness. Architectural concepts in 2026 prioritize biophilic design elements. This includes double-height glass panels facing the sun's trajectory, smart air purification systems, and central indoor courtyards that breathe. Check our latest residential property listings to see these principles executed in premium glass villas.",
    date: "May 24, 2026",
    author: "Asith Karunarathne",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: 3,
    title: "Commercial Real Estate: The Flight to Premium Assets",
    excerpt: "Why institutional capital is liquidating B-grade offices and reallocating to ultra-modern, carbon-neutral commercial hubs.",
    content: "Commercial investments are seeing a polarization. While traditional older office complexes face headwinds, premium, sustainable, LEED-certified smart buildings are commands record rents. Tenant firms prioritize workspace employee experiences. High-tech boardrooms, integrated gyms, and net-zero energy bills are standard expectations. Discover how Landora helps clients transition portfolios to these future-proof hubs.",
    date: "April 12, 2026",
    author: "Asith Karunarathne",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600&h=400"
  }
];

const PROPERTIES = [
  {
    id: 1,
    title: "Aura Oceanfront Glass Villa",
    type: "house",
    status: "for-sale",
    price: 1450000000, // Rs. 1.45 Billion LKR
    location: "Mirissa, Sri Lanka",
    beds: 5,
    baths: 6,
    landSize: "1.2 Acres",
    sqft: 6400,
    image: "assets/property_villa.png",
    gallery: [
      "assets/property_villa.png",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800&h=500",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800&h=500"
    ],
    description: "Nestled along the pristine beach coastline of Mirissa, Aura Villa represents the pinnacle of modern architectural achievement. Floor-to-ceiling glass paneling captures unmatched panoramic ocean views. Amenities include an outdoor infinity-edge pool, private beach access, a smart chef's kitchen, and a temperature-controlled wine cellar.",
    features: ["Infinity Pool", "Ocean View", "Smart Home Tech", "Wine Cellar", "Private Beach Access", "24/7 Security"],
    agentId: 1, // Asith
    yearBuilt: 2024,
    isFeatured: true
  },
  {
    id: 2,
    title: "Sovereign Penthouse at Skyline Towers",
    type: "apartment",
    status: "for-sale",
    price: 960000000, // Rs. 960 Million LKR
    location: "Colombo 07, Sri Lanka",
    beds: 3,
    baths: 3.5,
    landSize: "N/A",
    sqft: 3800,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "Commanding the top two floors of a landmark high-rise in Colombo 07, this penthouse offers 360-degree views of the Colombo skyline and Beira Lake. Designed by world-renowned interior decorators, it boasts white Italian marble floors, a private rooftop terrace, custom solid teak wood paneling, and access to a residents-only spa.",
    features: ["Rooftop Terrace", "Lake Views", "Private Elevator", "Italian Marble", "24/7 Concierge", "Sauna"],
    agentId: 1, // Asith
    yearBuilt: 2022,
    isFeatured: true
  },
  {
    id: 3,
    title: "Golden Crest Meadow Lands",
    type: "land",
    status: "for-sale",
    price: 250000000, // Rs. 250 Million LKR
    location: "Galle, Sri Lanka",
    beds: null,
    baths: null,
    landSize: "5.5 Acres",
    sqft: null,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "An exceptional, fully-cleared parcel of rolling land in the historic region of Galle. Zoned for immediate residential construction, this plot allows for a main estate house, a secondary guest villa, pool house, and gardens. Fully surveyed, soil tested, with utilities connected at the property boundary.",
    features: ["Fully Cleared", "Surveys Approved", "Utility Ready", "Zoned for Large Villa", "Scenic Views"],
    agentId: 2, // Ravindu
    yearBuilt: 2026,
    isFeatured: true
  },
  {
    id: 4,
    title: "The Helix Corporate Headquarters",
    type: "commercial",
    status: "for-rent",
    price: 13500000, // Rs. 13.5 Million LKR / month
    location: "Colombo 02, Sri Lanka",
    beds: null,
    baths: null,
    landSize: "2.1 Acres",
    sqft: 18500,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "A state-of-the-art corporate office building featuring a dynamic spiral atrium in Colombo 02. Outfitted with high-speed fiber lines, advanced energy monitoring, solar roof installations, open-plan workspaces, executive suites, and secure parking for 80 vehicles.",
    features: ["LEED Certified", "Fiber Internet", "Solar Panels", "Atrium Cafe", "80-car Garage", "Biometric Security"],
    agentId: 2, // Ravindu
    yearBuilt: 2025,
    isFeatured: false
  },
  {
    id: 5,
    title: "Whispering Pines Estate",
    type: "house",
    status: "for-sale",
    price: 795000000, // Rs. 795 Million LKR
    location: "Nuwara Eliya, Sri Lanka",
    beds: 4,
    baths: 4.5,
    landSize: "3.2 Acres",
    sqft: 4800,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "A premium colonial-style lodge crafted from stone and local timber in Nuwara Eliya. Features high vaulted ceilings, a massive floor-to-ceiling stone fireplace, modern hydronic underfloor heating, and a heated terrace overlooking the misty mountain hills.",
    features: ["Stone Fireplace", "Heated Floors", "Mountain Views", "Outdoor Hot Tub", "Heated Terrace", "Guest Cottage"],
    agentId: 2, // Ravindu
    yearBuilt: 2021,
    isFeatured: false
  },
  {
    id: 6,
    title: "Azure Vista Residential Plot",
    type: "land",
    status: "for-sale",
    price: 148000000, // Rs. 148 Million LKR
    location: "Nilaveli, Trincomalee",
    beds: null,
    baths: null,
    landSize: "0.85 Acres",
    sqft: null,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "A premium flat residential lot situated just yards from the powder-white sands of Nilaveli. Ideal for building a custom elevated beach house. All building permits are current and engineering reports are ready to transfer.",
    features: ["Ocean Access", "Level Ground", "Building Permits Active", "Engineer Survey Ready"],
    agentId: 2, // Ravindu
    yearBuilt: 2026,
    isFeatured: false
  },
  {
    id: 7,
    title: "Verdant Hills Commercial Tea Estate",
    type: "commercial",
    status: "for-sale",
    price: 2040000000, // Rs. 2.04 Billion LKR
    location: "Kandy, Sri Lanka",
    beds: 2,
    baths: 2,
    landSize: "28 Acres",
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1528258342082-03784b5857e8?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "A premium active tea plantation producing high-quality Ceylon tea in the hills of Kandy. The sale includes 24 planted acres, a newly built designer tasting and tour pavilion, a processing facility, and a boutique residential villa.",
    features: ["Active Production", "Tasting Pavilion", "Ceylon Tea Factory", "Boutique Bungalow", "Water Springs Included"],
    agentId: 1, // Asith
    yearBuilt: 2018,
    isFeatured: true
  },
  {
    id: 8,
    title: "Lumiere Glass Loft",
    type: "apartment",
    status: "for-rent",
    price: 2340000, // Rs. 2.34 Million LKR / month
    location: "Colombo 03, Sri Lanka",
    beds: 2,
    baths: 2,
    landSize: "N/A",
    sqft: 1950,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800&h=550",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800&h=550",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800&h=550"
    ],
    description: "Located in the vibrant Kollupitiya area in Colombo 03, this loft captures city-edge living perfectly. Offers double-height exposed concrete walls, custom woodwork, premium fixtures, and top-tier smart home automation.",
    features: ["Exposed Concrete", "Industrial Styling", "Modern Kitchen", "Smart Lighting", "Walk-in Wardrobe"],
    agentId: 1, // Asith
    yearBuilt: 2020,
    isFeatured: false
  }
];
