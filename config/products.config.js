/* ==========================================================================
   SHOP PRODUCTS  -  shown by the "shop" section (enable it in sections.config.js).
   No payments are processed on this site. The buyer pays on YOUR checkout page (Gumroad, Paddle, ...)
   or sends a local payment (Easypaisa, JazzCash, ... see payments.config.js).
   Each product: id, enabled, title, description, price (text, e.g. "$9"), thumbnail, badge (optional), category (optional)
   and either
     checkoutUrl       one checkout link (old format, still works), or
     checkoutOptions   one or several ways to pay. One option = a normal "Buy" button.
                       Several = "Buy" opens a chooser where the visitor picks. Each option:
                         id, enabled (true/false), type, label, note (short description shown under the label)
                         type "hosted"        + url      -> Card / PayPal / UPI / Pix ... on Gumroad, Paddle, Polar ...
                         type "hosted-local"  + url      -> a local hosted gateway (e.g. Safepay)
                         type "manual"        + methods  -> shows account details + "send proof" (payments.config.js)
   Checkout links must be https and on the list in allowlist.config.js, or they are hidden (and the build fails).
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.products = [
  { id: "sample-product", enabled: false, title: "Sample product", description: "Placeholder product.", price: "$9",
    thumbnail: "./poster.jpg", badge: "New", category: "Packs",
    checkoutOptions: [
      { id: "card",  enabled: true, type: "hosted", label: "Card / PayPal / UPI / Pix", note: "Visa, Mastercard, PayPal and local methods on the secure checkout page", url: "https://yourname.gumroad.com/l/sample" },
      { id: "local", enabled: true, type: "manual", label: "Pay locally", note: "Easypaisa, JazzCash, NayaPay, MCB, bKash, Nagad", methods: ["easypaisa", "jazzcash", "nayapay", "mcb", "bkash", "nagad"] }
    ] }
];
