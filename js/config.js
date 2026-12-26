// Everything about the store lives here. Change it, save, push.
window.SHOP = {
  // Stays false until license, address and phone below are real.
  // While false: preview banner, sample checkout, hidden from Google.
  live: false,

  license: "",        // OCM license number, required by New York on the site
  address: "",        // street address, e.g. "123 Example Ave, Queens, NY 11372"
  phone: "",          // e.g. "(718) 555-0100"
  addressJoke: "Top secret. Let's just say there's a basement near you.",

  // Link to your online ordering page (Dutchie, Blaze, Jane, ...).
  // With it, shop buttons go there. Without it, customers call to order.
  orderUrl: "",

  hours: [
    ["Monday to Thursday", "10 am to 10 pm"],
    ["Friday and Saturday", "10 am to 10 pm"],
    ["Sunday", "10 am to 10 pm"],
  ],
  open: 10,           // delivery slots, 24-hour clock
  close: 22,

  min: 40,            // minimum order, dollars
  fee: 5,             // delivery fee
  noFeeOver: 75,      // no delivery fee from this subtotal
  tax: 0.13,          // NY cannabis retail tax: 9% state + 4% local
};

// Delivery area
window.DELIVERY = {
  // Queens, as ranges [first, last]
  ranges: [[11004, 11005], [11101, 11109], [11351, 11379], [11385, 11385], [11411, 11436], [11691, 11697]],
  // Nassau County, one by one (PO-box-only ZIPs left out)
  zips: `11001 11003 11010 11020 11021 11023 11024 11030 11040 11042 11050 11096
    11501 11507 11509 11510 11514 11516 11518 11520 11530 11542 11545 11547 11548 11549
    11550 11552 11553 11554 11556 11557 11558 11559 11560 11561 11563 11565 11566 11568
    11569 11570 11572 11575 11576 11577 11579 11580 11581 11590 11596 11598
    11709 11710 11714 11732 11735 11753 11756 11758 11762 11765 11771 11783 11791 11793
    11797 11801 11803 11804`.split(/\s+/),
};
