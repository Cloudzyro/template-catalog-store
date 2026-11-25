// Store details: name, address, hours, delivery and the text around the catalog.
// Products and categories live in data/catalog.json (made by scripts/generate-catalog.mjs).

export const site = {
  name: "Ridgeline Supply Co.",
  shortName: "Ridgeline Supply",
  description:
    "A neighborhood hardware and home store: tools, fasteners, paint, garden and plumbing supplies, with same-day pickup and local delivery.",
  // Set NEXT_PUBLIC_SITE_URL to your real address so the sitemap and social previews use it.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, ""),
  email: "counter@ridgelinesupply.example",
  phone: "(541) 555-0142",
  address: { street: "418 Alder Street", city: "Cedar Hollow", region: "OR", postal: "97000" },
  todayLine: "Open 7 am to 8 pm, Sundays 9 am to 5 pm",
  hours: [
    { days: "Monday to Friday", time: "7 am to 8 pm" },
    { days: "Saturday", time: "8 am to 8 pm" },
    { days: "Sunday", time: "9 am to 5 pm" },
  ],
  hero: {
    title: "The hardware store on Alder Street, with every shelf online",
    text: "Tools, fasteners, paint, garden and plumbing supplies. Order by 2 pm and pick it up at the counter the same day, or have it delivered in town.",
  },
  services: [
    {
      title: "Pickup at the counter",
      text: "Orders placed by 2 pm are ready the same afternoon. We'll email when it's bagged, and you pay when you collect.",
    },
    {
      title: "Delivery in town",
      text: "Free within 10 miles on orders over $75, otherwise $9. Lumber and bagged soil go out on Tuesdays and Fridays.",
    },
    {
      title: "Returns",
      text: "Bring it back within 60 days with the receipt for a refund. Mixed paint can't be returned, but we'll remix a color that's off.",
    },
  ],
  // A hosted cart or checkout address. Set NEXT_PUBLIC_CHECKOUT_URL to send the cart there
  // (put {items} where the items go, as SKU:quantity pairs separated by commas).
  // With none set, Check out opens the order request page instead.
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL || "",
  freeDeliveryOver: 75,
  footerNote: "Ridgeline Supply Co. is a fictional store. Products, prices and ratings are sample data.",
};
