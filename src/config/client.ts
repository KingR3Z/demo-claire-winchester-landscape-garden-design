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
    { name: "Frederique Lambrakis-Haddad", rating: 5, text: "Claire did a large and complicated project for us and we were really, really happy with her artistic eye and the quality of plants and products she provided.  She project managed--and her gardening team were also brilliant.  We are now a few months later, moving into the winter months in a very particularly challenging setting (lots of wind and such,) and our plants still look wonderful and have transformed our outdoor space. It looks magical. We picked Claire for her taste as we loved her eye for detail but also appreciate her mixing of wild and hardier plants--and do not regret our decision!  Thank you Claire (and your team) for your gorgeous landscaping and outdoor design!", date: "4 months ago" },
    { name: "Alan Bird", rating: 5, text: "We have really enjoyed working with Claire. She rapidly understood what we were trying to achieve, and how best to organise our project within the confines of our budget. She has been responsive and creative, and she managed the execution of the project in a really efficient way. We are delighted with the finished product, and would warmly recommend Claire to anyone who is looking to undertake a garden or landscaping project at home.", date: "a year ago" },
    { name: "Matt Mander-Anastasi", rating: 5, text: "Claire really gave us a dream garden. We were also doing up our house at the same time and we gave her an extremely challenging budget and she worked so diligently and prioritised the things that matter. We really have a beautiful garden and couldn’t be happier with it. I find that the best quality of a designer is to really listen and follow a brief. We gave a very specific brief and the result was better than we had ever anticipated. Well done Claire, and thank you!", date: "a year ago", badge: "Local Guide" },
    { name: "Mark Packham", rating: 5, text: "I have been fortunate enough to work with Claire on a number of projects around Brighton and Hove and have witnessed first-hand the transformational impact her designs have on her clients' outdoor spaces.  Professional, engaging, and considerate with a designers eye, Claire is a pleasure to work with.  I can recommend Claire's services without any hesitation.", date: "a year ago" },
    { name: "catherine woods", rating: 5, text: "Claire is a joy to work with and has created a design that will transform our neglected garden into a beautiful space yet is still well within our budget.", date: "a year ago" },
    { name: "Victoria Knight", rating: 5, text: "Amazing- well and truly listens to everything you ask. Great expertise and experience super knowledgeable of different materials and styles. Always on time and very professional. Everything is 5*", date: "2 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Claire Winchester Landscape & Garden Design | Landscaper in Brighton",
    description: "Professional landscaper in Brighton. 5.0-star rated on Google. Call for a free quote.",
  },
};
