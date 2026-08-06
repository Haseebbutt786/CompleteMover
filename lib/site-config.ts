export const siteConfig = {
  name: "CompleteMoveServices",
  shortName: "CompleteMove",
  tagline: "Moved with care. Delivered on time.",
  description:
    "Professional same-day courier and full-service removals across Dagenham, East London and beyond. Fully insured, GPS-tracked, and handled with genuine care from the first box to the last mile.",
  url: "https://www.completemoveservices.co.uk",
  phone: "+44 7438 888400",
  phoneDisplay: "07438 888400",
  whatsapp: "447438888400",
  email: "haseebbuttart@gmail.com",
  address: {
    line1: "Unit 4, Merlin Way",
    line2: "Dagenham",
    city: "Dagenham",
    postcode: "RM9 6RA",
    country: "United Kingdom",
  },
  hours: [
    { days: "Monday – Friday", time: "07:00 – 19:00" },
    { days: "Saturday", time: "08:00 – 16:00" },
    { days: "Sunday", time: "On-call for urgent courier only" },
  ],
  coordinates: {
    lat: 51.5423,
    lng: 0.1502,
  },
  social: {
    facebook: "https://facebook.com/completemoveservices",
    instagram: "https://instagram.com/completemoveservices",
    linkedin: "https://linkedin.com/company/completemoveservices",
  },
  stats: [
    { value: "12,600+", label: "Deliveries completed" },
    { value: "98%", label: "On-time rate" },
    { value: "3,400+", label: "Removals handled" },
    { value: "4.9/5", label: "Average customer rating" },
  ],
};

export type SiteConfig = typeof siteConfig;
