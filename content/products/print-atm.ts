import type { Product } from "./types";

export const printAtm: Product = {
  slug: "print-atm",
  name: "EMOQA Print ATM",
  short: "Print ATM",
  menu: "Self-service printing kiosk",
  parts: ["software", "hardware", "deployment"],
  summary: "A standalone, plug-and-play printing kiosk. Users send, pay and print on their own, under your brand.",
  headline: "Print anytime, anywhere.",
  positioning:
    "A smart, standalone self-service printing kiosk for campuses, offices, public spaces and enterprises. Plug-and-play, and fully white-label for your brand.",
  seo: {
    title: "Print ATM: Self-Service Printing Kiosk, White-Label | EMOQA",
    description:
      "EMOQA Print ATM is a plug-and-play, white-label self-service printing kiosk with a 16.5\" touchscreen, secure payments, digital receipts and remote monitoring. ₹1,30,000 all-inclusive, excluding GST.",
  },
  image: { src: "/renders/print-atm", width: 947, height: 1615, alt: "EMOQA Print ATM kiosk with a 16.5 inch touchscreen, payment reader and print output tray" },
  cta: {
    primary: "Enquire About Print ATM",
    secondary: "Discuss a White-Label Deployment",
    closing: "Bring Print ATM to your location",
    closingText: "Tell us where it will go, how many units you need and how you want it branded. We will come back with the details.",
  },
  overview: {
    heading: "All-in-one self-service printing",
    paragraphs: [
      "EMOQA Print ATM lets people print documents without a counter or an attendant. They send a document, pay securely and collect their print, all from one kiosk.",
      "It is a standalone, plug-and-play unit built on an industrial kiosk for 24×7 use. It is fully white-label, so it carries your brand, and an admin portal lets you monitor and manage it remotely.",
    ],
  },
  problem: {
    title: "Printing still depends on a counter and opening hours",
    text: "On campuses, in offices and in public places, people queue at a print shop or hunt for a shared printer, then wait for someone to take payment. When the counter closes, printing stops.",
  },
  solution: {
    title: "A kiosk that handles the whole print job",
    text: "Print ATM brings upload, payment, printing and the receipt into one self-service machine that keeps working around the clock and can be managed remotely.",
  },
  blocks: [
    {
      type: "steps",
      heading: "Send, pay, print",
      intro: "Every print job follows the same four steps on the 16.5\" touchscreen.",
      steps: [
        { title: "Upload file", text: "The user sends the document they want to print." },
        { title: "Make payment", text: "They pay securely at the kiosk." },
        { title: "Print", text: "The document prints instantly." },
        { title: "Get receipt", text: "A digital receipt is issued for the transaction." },
      ],
    },
    {
      type: "specs",
      heading: "Specifications",
      rows: [
        ["Display", "16.5\" touchscreen"],
        ["Computer", "Windows, 4 GB RAM, 256 GB SSD"],
        ["Printer", "Canon printer, 250-page capacity, expandable up to 900 pages"],
        ["Enclosure", "Industrial kiosk, built for 24×7 use"],
        ["Data", "DPDP compliant, for privacy and data security"],
        ["Operation", "Standalone, plug-and-play"],
        ["Payments", "Secure payments with digital receipts"],
        ["Management", "Remote monitoring and management through the admin portal"],
      ],
    },
    {
      type: "columns",
      heading: "A complete white-label solution",
      intro: "Print ATM is built to run under your name.",
      groups: [
        { title: "Your brand, your look", items: ["The kiosk and its screens carry your branding"] },
        { title: "Admin portal", items: ["Monitor and manage your kiosks remotely"] },
        { title: "Franchise / network add-on", items: ["Run Print ATM as a franchise or as part of a wider network"] },
        { title: "Fully configurable and scalable", items: ["Start with one kiosk and add more as you grow"] },
      ],
    },
    {
      type: "list",
      dark: true,
      heading: "₹1,30,000 all-inclusive",
      intro: "One price for the complete kiosk, without GST.",
      items: [
        "Standalone, plug-and-play operation",
        "Secure payments and digital receipts",
        "Remote monitoring and management",
        "Ideal for campuses, corporates, libraries, co-working spaces and public locations",
      ],
    },
    {
      type: "audience",
      heading: "Ideal for",
      groups: [
        { title: "Education", items: ["Campuses", "Libraries"] },
        { title: "Work", items: ["Corporates", "Offices", "Co-working spaces"] },
        { title: "Public", items: ["Public locations", "Enterprises"] },
      ],
    },
  ],
  faqs: [
    { q: "How much does Print ATM cost?", a: "The all-inclusive price is ₹1,30,000, excluding GST." },
    { q: "Can it carry our brand?", a: "Yes. Print ATM is fully white-label: your brand and your look on the kiosk and its screens." },
    { q: "How many pages can it print before refilling?", a: "The Canon printer holds 250 pages, expandable up to 900 pages." },
    { q: "Can we manage several kiosks?", a: "Yes. The admin portal gives remote monitoring and management, and a franchise or network add-on is available." },
  ],
  industries: ["education", "enterprise", "public-sector", "smart-infrastructure"],
  services: ["hardware-engineering", "complete-solution-development"],
  related: ["digital-signage-cms", "smart-student-system"],
};
