// Central store details. Edit here and every section updates.
// Items marked TODO must be confirmed with the client before launch.

export const site = {
  name: "Keerthy Medical Stores",
  legalName: "Keerthy Medical Stores Pvt Ltd",
  branch: "Karimnagar",
  tagline: "Your 24-hour pharmacy in Karimnagar",

  address: {
    line1: "D.No 3-1-344, Ambedkar Road",
    line2: "Christian Colony",
    city: "Karimnagar",
    state: "Telangana",
    pin: "505001",
  },

  // Main store phone (from the Google listing).
  phone: { display: "+91 87126 13576", tel: "+918712613576" },

  // Door delivery numbers (provided by the client).
  deliveryPhones: [
    { display: "+91 87126 13575", tel: "+918712613575" },
    { display: "+91 87126 13576", tel: "+918712613576" },
  ],

  // TODO(client): confirm which number is on WhatsApp. Using the main store number for now.
  whatsapp: { display: "+91 87126 13576", number: "918712613576" },

  hours: "Open 24 hours, 7 days a week",

  geo: { lat: 18.4432611, lng: 79.1288094 },

  // Offers stated by the client.
  offers: {
    discount: "20% off on all items",
    discountNote: "Flat 20% discount on every item in the store.",
    delivery: "Free door delivery",
    deliveryNote: "Free door delivery on every order. No minimum order value.",
  },

  // TODO(client): confirm the delivery area (which localities / how many km).
  deliveryArea: "Door delivery in and around Karimnagar town.",

  // Opens this store's exact Google listing (place ID).
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Keerthy+Medical+Stores+Ambedkar+Road+Karimnagar&query_place_id=ChIJlbwh9_jZzDsRpLFEB4OzJtA",

  // TODO(client): set the real production domain once decided.
  url: "https://keerthy-medical-karimnagar.vercel.app",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp.number}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const defaultWhatsAppMessage =
  "Hello Keerthy Medical Stores, I would like to order medicines. I am sending my prescription.";

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export const mapEmbedUrl = `https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`;
