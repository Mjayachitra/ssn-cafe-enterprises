export const BUSINESS = {
  name: "SSN Café Enterprises",
  shortName: "SSN Café",
  proprietor: "K. Dhanasekar",
  phones: [
    { label: "9840 300 830", href: "tel:+919840300830" },
    { label: "98846 92988", href: "tel:+919884692988" },
  ],
  email: "ssn071180@gmail.com",
  emailHref: "mailto:ssn071180@gmail.com",
  addressLines: [
    "No.102, Black T.5 75 Emaar Esplanade,",
    "New Vaithiyanathan Street,",
    "Chennai - 600081.",
  ],
  address:
    "No.102, Black T.5 75 Emaar Esplanade, New Vaithiyanathan Street, Chennai - 600081.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.102%2C%20Black%20T.5%2075%20Emaar%20Esplanade%2C%20New%20Vaithiyanathan%20Street%2C%20Chennai%20-%20600081",
};

export const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Products", id: "products" },
  { label: "Our Machines", id: "machines" },
  { label: "Events & Catering", id: "events" },
  { label: "Contact Us", id: "contact" },
];

export const ENQUIRY_SERVICES = {
  corporate: "Corporate Coffee & Tea Management",
  rental: "Beverage Machine Rental with Consumable Supply",
  wholesale: "Wholesale Distribution of Beverages & Snacks",
  canteen: "Canteen Management",
  events: "Events & Catering",
  general: "General Enquiry",
};

export const ENQUIRY_TYPES = Object.values(ENQUIRY_SERVICES);

export const EVENT_TYPES = [
  "Birthday Celebrations",
  "Weddings & Receptions",
  "Private & Family Gatherings",
  "Corporate Conferences",
  "Retail Showroom Launches",
  "Hospital & Institutional Events",
  "College Fests & School Events",
  "Standalone Beverage Orders",
];
