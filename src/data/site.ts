// Single source of truth for contact details and copy.
// Edit here and every section + the footer updates together.

export const school = {
  name: "Marvels Academy School",
  tagline: "Days of Glory",
  location:
    "Gayaza Road, opposite Codo Petrol Station, before Ku Mubeega, Mpererwe, Kampala",
  postal: "P.O. Box 31254 Kampala",
  coords: { lat: 0.392301, lng: 32.580311 },
} as const;

export const contact = {
  phone1Display: "0777 802 629",
  phone1Tel: "+256777802629",
  phone2Display: "0758 569 992",
  phone2Tel: "+256758569992",
  whatsapp: "https://wa.me/256758569992",
  email: "academymarvels@gmail.com",
} as const;

// Google Maps links built from the exact coordinates.
export const maps = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${school.coords.lat},${school.coords.lng}`,
  embed: `https://www.google.com/maps?q=${school.coords.lat},${school.coords.lng}&hl=en&z=16&output=embed`,
  view: `https://www.google.com/maps/search/?api=1&query=${school.coords.lat},${school.coords.lng}`,
} as const;

// PROGRAMS — age ranges are PLACEHOLDERS.
// TODO(client): confirm the exact age range for each programme, then update `age`.
export const programs = [
  {
    name: "Crèche / Baby Care",
    age: "3 months – 1 year", // TODO(client): confirm age range
    blurb:
      "Gentle, nurturing day care for our youngest — held, fed and watched over by warm hands.",
  },
  {
    name: "Pre-School",
    age: "2 – 3 years", // TODO(client): confirm age range
    blurb:
      "First steps into routine and friendship through play, songs and gentle structure.",
  },
  {
    name: "Nursery",
    age: "3 – 5 years", // TODO(client): confirm age range
    blurb:
      "Letters, numbers and confidence — early learning that meets each child where they are.",
  },
  {
    name: "Day & Boarding Care",
    age: "From 4 years", // TODO(client): confirm age range
    blurb:
      "Full-day and boarding care with meals, rest and supervision in a safe, settled home.",
  },
] as const;

// WHY PARENTS CHOOSE US — modest, honest claims only.
export const pillars = [
  {
    title: "Welcomed at the gate",
    body: "Every child is met by name each morning, with the individual attention that helps them settle and belong.",
  },
  {
    title: "Safe, secure, colourful",
    body: "A clean, secured and cheerful environment designed so children can explore and play with confidence.",
  },
  {
    title: "Clean water & health care",
    body: "Clean drinking water and attentive day-to-day health care, so a child's basic needs are always looked after.",
  },
  {
    title: "Caring, present teachers",
    body: "Teachers who show up for their pupils — patient, encouraging and genuinely glad to see them.",
  },
] as const;

export const nav = [
  { label: "Programs", href: "#programs" },
  { label: "Why us", href: "#why" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;
