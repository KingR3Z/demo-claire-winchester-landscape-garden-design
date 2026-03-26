export const client = {
  // Business Details
  name: "Claire Winchester Landscape & Garden Design",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Brighton.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07714 336116",
  email: "",
  website: "",

  // Location
  address: "Brighton",
  city: "Brighton",
  county: "",
  postcode: "",
  basedIn: "Brighton",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Frederique Lambrakis-Haddad", rating: 5, text: "Claire did a large and complicated project for us and we were really, really happy with her artistic eye and the quality of plants and products she provided.  She project managed--and her gardening team were also brilliant.  We are now a …  ", date: "4 months ago" },
    { name: "Helen Schamroth", rating: 5, text: "Claire designed and managed the transformation of our roof terrace. From the moment we met her we felt confident that she could help us realise our dreams in creating a wonderful outdoor space. We found her to be attentive and diligent and very easy", date: "3 years ago" },
    { name: "Pearly Grey", rating: 5, text: "It was a pleasure working with Claire. We had to communicate remotely until she came on site to oversee the project. Her responses and plan came together perfectly. …  ", date: "5 years ago" },
    { name: "Lynn Baxter", rating: 5, text: "Words cannot describe how pleased we are that we came across Claire.  We had no idea about what to do with our garden. We had just got an adorable …  ", date: "4 years ago" },
    { name: "John Howard", rating: 5, text: "Claire is an excellent garden designer. She really listened to what we wanted, took account of our lifestyle, the surrounding area, the location of the sun and the style of our house. I’d highly recommend to anyone. We can’t wait to start turning the", date: "5 years ago" },
    { name: "andrew rance", rating: 5, text: "Had an amazing experience with Claire. Great designs for the backgarden, took onboard what we wanted and made great suggestions for the space. …  ", date: "4 years ago" },
    { name: "Garth", rating: 5, text: "We thoroughly recommend Claire Winchester Landscape & Garden Design.  From the onset of our foray into garden design, Claire has been an incredible …  ", date: "4 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Claire Winchester Landscape & Garden Design | Landscaper in Brighton",
    description: "Professional landscaper in Brighton. 5.0-star rated on Google. Call for a free quote.",
  },
};
