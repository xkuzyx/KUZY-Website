/* ==========================================================================
   PAYMENTS  -  local "manual" payment details shown in the shop's "Pay locally" panel.
   The site never processes money. The buyer sends the payment to the account shown here,
   then sends the transaction ID + screenshot through one of the "proof" links.
   ALWAYS confirm the money arrived in YOUR app before sending a file (screenshots can be faked).

   This file is PUBLIC (anyone can read it). Only put what a buyer needs to pay you:
   account title + number/IBAN. NEVER put your CNIC/ID number, passwords, PINs or card numbers here.

   Each method: id, enabled, label, bank (optional), accountTitle, accountNumber,
                instructions (optional text), qr (optional local image, e.g. "./photos/qr-easypaisa.png")
   A product picks methods in products.config.js:  { type: "manual", methods: ["easypaisa", "jazzcash"] }
   (leave out "methods" to show every enabled method).
   The examples below are OFF and use placeholder data - fill in your real details and set enabled: true.

   After editing this file or products.config.js or allowlist.config.js run:  npm run payments:approve
   (the build refuses to run if these files changed without approval - this stops silent tampering).
   No Node on your computer? Copy the PAYMENTS_FINGERPRINT value printed by the failed Netlify build into
   Site settings -> Environment variables (name: PAYMENTS_FINGERPRINT) and redeploy.
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.payments = {
  methods: [
    { id: "easypaisa", enabled: false, label: "Easypaisa", bank: "Easypaisa", accountTitle: "YOUR NAME", accountNumber: "03XX-XXXXXXX", instructions: "Send the exact amount to this number." },
    { id: "jazzcash",  enabled: false, label: "JazzCash",  bank: "JazzCash",  accountTitle: "YOUR NAME", accountNumber: "03XX-XXXXXXX", instructions: "" },
    { id: "nayapay",   enabled: false, label: "NayaPay",   bank: "NayaPay",   accountTitle: "YOUR NAME", accountNumber: "03XX-XXXXXXX", instructions: "" },
    { id: "mcb",       enabled: false, label: "MCB Bank",  bank: "MCB Bank",  accountTitle: "YOUR NAME", accountNumber: "PK00 MUCB 0000 0000 0000 0000", instructions: "Bank transfer / IBAN." },
    { id: "bkash",     enabled: false, label: "bKash",     bank: "bKash",     accountTitle: "YOUR NAME", accountNumber: "01XXX-XXXXXX", instructions: "" },
    { id: "nagad",     enabled: false, label: "Nagad",     bank: "Nagad",     accountTitle: "YOUR NAME", accountNumber: "01XXX-XXXXXX", instructions: "" }
  ],
  // "Send proof" buttons shown under the account details. Telegram/WhatsApp links or an email address. Empty = hidden.
  proof: { telegram: "", whatsapp: "", email: "" }
};
