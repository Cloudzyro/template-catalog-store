// Shop details: name, address, hours, delivery and the text around the catalog.
// Products and categories live in data/catalog.json (made by scripts/generate-catalog.mjs).

export const site = {
  name: "Pennock & Sons",
  shortName: "Pennock & Sons",
  description:
    "An independent hardware shop in Otley: tools, fixings, paint, garden and plumbing supplies, with same-day click and collect and local delivery.",
  // Set NEXT_PUBLIC_SITE_URL to your real address so the sitemap and social previews use it.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, ""),
  email: "counter@pennockandsons.example",
  phone: "0113 496 0142",
  address: { street: "18 Kirkgate", city: "Otley", region: "West Yorkshire", postal: "LS21 3HN" },
  todayLine: "Open 8am to 5.30pm, Sundays 10am to 4pm",
  hours: [
    { days: "Monday to Friday", time: "8am to 5.30pm" },
    { days: "Saturday", time: "8am to 5pm" },
    { days: "Sunday", time: "10am to 4pm" },
  ],
  hero: {
    title: "The hardware shop on Kirkgate, with every shelf online",
    text: "Tools, fixings, paint, garden and plumbing supplies. Order by 2pm and collect it from the counter the same day, or have it delivered around Otley.",
  },
  services: [
    {
      title: "Click and collect",
      text: "Orders placed by 2pm are ready the same afternoon. We'll email when it's bagged, and you pay when you collect.",
    },
    {
      title: "Local delivery",
      text: "Free within 10 miles on orders over £50, otherwise £6. Timber and bagged compost go out on Tuesdays and Fridays.",
    },
    {
      title: "Returns",
      text: "Bring it back within 30 days with the receipt for a refund. Mixed paint can't be returned, but we'll remix a colour that's off. This doesn't affect your statutory rights.",
    },
  ],
  // A hosted cart or checkout address. Set NEXT_PUBLIC_CHECKOUT_URL to send the cart there
  // (put {items} where the items go, as SKU:quantity pairs separated by commas).
  // With none set, Check out opens the order request page instead.
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL || "",
  freeDeliveryOver: 50,
  footerNote: "Pennock & Sons is a fictional shop. Products, prices and ratings are sample data. Prices include VAT.",
};
