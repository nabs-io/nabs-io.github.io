// NABS.IO website settings. Edit prices, allowances and contact details here.
// The publishable key is designed to be public. NEVER put a secret key in this file.
window.NABS_CONFIG = {
  showPricing: true,
  currency: "USD",
  setupFee: 250,
  packages: [
    { id: "starter", name: "Starter", messages: 300, monthly: 49 },
    { id: "standard", name: "Standard", messages: 600, monthly: 75, featured: true },
    { id: "plus", name: "Plus", messages: 1000, monthly: 99 }
  ],
  contact: {
    email: "nabsandco@gmail.com",
    whatsapp: "+2347065873292",
    facebook: "https://www.facebook.com/share/1AmvAosaQa/"
  },
  supabaseUrl: "https://bsikcsyjynlwlsnhokyv.supabase.co",
  web3formsKey: "2b01606a-1433-4053-91d7-f028d50582d0",
  supabaseKey: "sb_publishable_5y9O25jq-65h2n3OIg-R6Q_T1AKf5Is"
};
