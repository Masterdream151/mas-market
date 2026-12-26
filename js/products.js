// The menu. Copy a block to add a product. Photos go in img/ (4:3, about 640x480).
// flower / concentrate are grams, used to keep each bag under the daily legal limit
// (85 g flower, 24 g concentrated). Don't claim effects or health benefits: NY bans it in ads.
window.PRODUCTS = [
  {
    name: "Sour Diesel", category: "Flower", type: "Sativa",
    detail: "Fuel, citrus peel", photo: "sour-diesel.jpg",
    sizes: [
      { label: "3.5 g", price: 45, flower: 3.5, concentrate: 0 },
      { label: "7 g", price: 80, flower: 7, concentrate: 0 },
      { label: "14 g", price: 150, flower: 14, concentrate: 0 },
    ],
  },
  {
    name: "Northern Lights", category: "Flower", type: "Indica",
    detail: "Pine, sweet spice", photo: "northern-lights.jpg",
    sizes: [
      { label: "3.5 g", price: 42, flower: 3.5, concentrate: 0 },
      { label: "7 g", price: 76, flower: 7, concentrate: 0 },
    ],
  },
  {
    name: "Blue Dream", category: "Flower", type: "Hybrid",
    detail: "Berry, cedar", photo: "blue-dream.jpg",
    sizes: [
      { label: "3.5 g", price: 40, flower: 3.5, concentrate: 0 },
      { label: "7 g", price: 74, flower: 7, concentrate: 0 },
    ],
  },
  {
    name: "Granddaddy Purple", category: "Flower", type: "Indica",
    detail: "Grape, earth", photo: "granddaddy-purple.jpg",
    sizes: [
      { label: "3.5 g", price: 48, flower: 3.5, concentrate: 0 },
    ],
  },
  {
    name: "Jack Herer pre-roll", category: "Pre-rolls", type: "Sativa",
    detail: "Pepper, pine", photo: "jack-herer-preroll.jpg",
    sizes: [
      { label: "1 g", price: 12, flower: 1, concentrate: 0 },
    ],
  },
  {
    name: "Hybrid pre-roll pack", category: "Pre-rolls", type: "Hybrid",
    detail: "Five half-grams", photo: "preroll-pack.jpg",
    sizes: [
      { label: "2.5 g", price: 32, flower: 2.5, concentrate: 0 },
    ],
  },
  {
    name: "OG Kush pre-roll", category: "Pre-rolls", type: "Indica",
    detail: "Lemon, earth", photo: "og-kush-preroll.jpg",
    sizes: [
      { label: "1 g", price: 13, flower: 1, concentrate: 0 },
    ],
  },
  {
    name: "Live resin cartridge", category: "Vapes", type: "Hybrid",
    detail: "510 thread, battery not included", photo: "cartridge.jpg",
    sizes: [
      { label: "0.5 g", price: 38, flower: 0, concentrate: 0.5 },
      { label: "1 g", price: 62, flower: 0, concentrate: 1 },
    ],
  },
  {
    name: "All-in-one vape", category: "Vapes", type: "Sativa",
    detail: "Rechargeable", photo: "all-in-one.jpg",
    sizes: [
      { label: "1 g", price: 58, flower: 0, concentrate: 1 },
    ],
  },
  {
    name: "Blackberry gummies", category: "Edibles", type: "Indica",
    detail: "10 pieces, 10 mg THC each", photo: "blackberry-gummies.jpg",
    sizes: [
      { label: "100 mg", price: 22, flower: 0, concentrate: 0.1 },
    ],
  },
  {
    name: "Ginger gummies", category: "Edibles", type: "Hybrid",
    detail: "10 pieces, 5 mg THC each", photo: "ginger-gummies.jpg",
    sizes: [
      { label: "50 mg", price: 18, flower: 0, concentrate: 0.05 },
    ],
  },
  {
    name: "Chocolate bar", category: "Edibles", type: "Hybrid",
    detail: "10 squares, 10 mg THC each", photo: "chocolate.jpg",
    sizes: [
      { label: "100 mg", price: 25, flower: 0, concentrate: 0.1 },
    ],
  },
  {
    name: "Live resin sugar", category: "Concentrates", type: "Hybrid",
    detail: "Wet, sugary crystals", photo: "live-resin-sugar.jpg",
    sizes: [
      { label: "1 g", price: 65, flower: 0, concentrate: 1 },
    ],
  },
  {
    name: "Crumble", category: "Concentrates", type: "Indica",
    detail: "Dry, crumbly wax", photo: "crumble.jpg",
    sizes: [
      { label: "1 g", price: 48, flower: 0, concentrate: 1 },
    ],
  },
];
