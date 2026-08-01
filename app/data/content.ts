export const locations = [
  { slug: "downtown-dubai", name: "Downtown Dubai", title: "Luxury Car Rental Downtown Dubai", description: "Private delivery to Downtown Dubai hotels, residences and offices, including Burj Khalifa and Dubai Mall addresses." },
  { slug: "dubai-marina", name: "Dubai Marina", title: "Luxury Car Rental Dubai Marina", description: "Luxury and performance car delivery throughout Dubai Marina, with flexible daily, weekly and monthly rental." },
  { slug: "palm-jumeirah", name: "Palm Jumeirah", title: "Luxury Car Rental Palm Jumeirah", description: "Discreet vehicle delivery to Palm Jumeirah hotels, villas and residences at a time arranged around you." },
  { slug: "jbr", name: "JBR", title: "Luxury Car Rental JBR Dubai", description: "Premium car rental delivered to Jumeirah Beach Residence for holidays, events and longer stays." },
  { slug: "business-bay", name: "Business Bay", title: "Luxury Car Rental Business Bay", description: "Executive and luxury car delivery to Business Bay offices, hotels and residential towers." },
  { slug: "dubai-airport", name: "Dubai Airport", title: "Luxury Car Rental Dubai Airport", description: "Pre-arranged luxury car delivery near DXB terminals, with documentation confirmed before arrival." },
];

export const articles = [
  { slug: "best-luxury-suvs-dubai", title: "Best Luxury SUVs to Rent in Dubai", category: "Car Comparisons", date: "2026-08-01", readTime: "7 min", image: "/cars/range-rover-vogue.webp", excerpt: "Compare space, comfort and presence across Dubai's most compelling premium SUVs.", sections: [
    ["What makes a luxury SUV right for Dubai?", "Dubai rewards a vehicle that combines calm motorway refinement, strong air conditioning, generous luggage space and effortless visibility. A luxury SUV can move from an airport collection to a five-star arrival without asking its passengers to compromise."],
    ["Range Rover Vogue", "The Range Rover Vogue suits drivers prioritising quiet comfort, a commanding seating position and an understated arrival. It is particularly well matched to business stays, family itineraries and longer bookings."],
    ["Mercedes-AMG G63", "The G63 delivers unmistakable presence with a more performance-led character. It is an emotional choice for clients who want an SUV to feel as memorable as a sports car while retaining five-seat practicality."],
    ["ROX 01", "The six-seat ROX 01 is a useful alternative for groups seeking modern hybrid capability, flexible seating and a refined cabin at a more accessible daily rate."],
  ]},
  { slug: "porsche-911-gt3-rs-vs-carrera-gts", title: "Porsche GT3 RS vs Carrera GTS in Dubai", category: "Car Comparisons", date: "2026-07-22", readTime: "6 min", image: "/cars/porsche-911.webp", excerpt: "Two Porsche 911 experiences, compared for performance, comfort and everyday use.", sections: [
    ["Two interpretations of the 911", "The GT3 RS and Carrera 4 GTS share an iconic silhouette but serve different types of driver. One is focused and theatrical; the other blends serious pace with greater everyday flexibility."],
    ["Choose the GT3 RS for theatre", "For a special occasion or a focused weekend drive, the GT3 RS offers the sharper sense of event. Its design communicates motorsport intent before the engine even starts."],
    ["Choose the Carrera GTS for range", "The Carrera 4 GTS is the more versatile choice for a full Dubai itinerary. Its all-wheel-drive confidence and four-seat layout make it easier to enjoy across longer bookings."],
  ]},
  { slug: "driving-in-dubai-guide", title: "Driving in Dubai: A Practical Luxury Rental Guide", category: "Driving Guides", date: "2026-07-14", readTime: "8 min", image: "/cars/rovan-hero.webp", excerpt: "Documents, road etiquette, tolls and practical advice before driving in Dubai.", sections: [
    ["Documents to prepare", "UAE residents normally need a valid UAE driving licence and Emirates ID. International visitors should prepare a passport, visit visa, home-country licence and an international driving permit where required for their licence country."],
    ["Salik and road rules", "Dubai uses automated Salik toll gates and extensive speed-camera enforcement. Confirm the rental company's mileage, toll and fine administration terms before handover, and follow the posted speed limit."],
    ["Plan delivery before arrival", "Sharing your flight, hotel or residence details early gives the rental team time to confirm access, documentation and a practical handover point."],
  ]},
  { slug: "best-cars-business-meetings-dubai", title: "Best Cars for Business Meetings in Dubai", category: "Luxury Lifestyle", date: "2026-07-05", readTime: "5 min", image: "/cars/range-rover-sport.webp", excerpt: "Luxury cars that communicate confidence without compromising comfort or discretion.", sections: [
    ["Presence should feel effortless", "A business rental should be comfortable in traffic, simple to enter and exit, and appropriate at offices, hotels and private venues. The strongest choice is often the vehicle that feels composed rather than loud."],
    ["Range Rover for understated confidence", "Range Rover models offer a strong balance of cabin refinement, luggage capacity and discreet authority, making them a natural fit for executive schedules."],
    ["G63 for a bolder arrival", "For clients whose personal brand calls for something more assertive, the Mercedes-AMG G63 creates an unmistakable arrival while remaining practical throughout the day."],
  ]},
  { slug: "palm-jumeirah-road-trip", title: "A Considered Palm Jumeirah Driving Guide", category: "Dubai Guides", date: "2026-06-28", readTime: "6 min", image: "/cars/rox-01.webp", excerpt: "Plan a polished Palm Jumeirah itinerary with the right car and realistic timing.", sections: [
    ["Start outside peak traffic", "The Palm's main road can become busy around hotel check-in, dinner and event times. An early morning start gives you calmer roads and easier access to waterfront stops."],
    ["Choose comfort over excess", "A refined SUV works especially well for the Palm, offering easy visibility, space for guests and luggage, and a composed cabin between stops."],
    ["Arrange collection around your stay", "If the car is only needed for part of the visit, confirm hotel delivery and collection times in advance so the rental fits naturally around your reservation."],
  ]},
];

export const getLocation = (slug: string) => locations.find((location) => location.slug === slug);
export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
