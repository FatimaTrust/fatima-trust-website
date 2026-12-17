/* FATIMA TRUST: Update all organization details in this file before launch.
   Keep donationDetailsVerified false until the actual recipient accounts are confirmed.
   Set formEndpoint to the real Formspree form URL, not a private API key. */
window.TRUST_CONFIG = {
  email: "info@fatimatrust.org",
  emailVerified: false,        // Set true once this mailbox is confirmed
  phone: "+92 3XX XXX XXXX",
  phoneNumber: "",             // e.g. +923001234567 — confirmed number only
  whatsappDisplay: "+92 3XX XXX XXXX",
  whatsappNumber: "",          // digits only, country code included
  address: "Pakistan · Office details forthcoming",
  mapQuery: "Pakistan",
  formEndpoint: "",            // e.g. https://formspree.io/f/your_form_id
  donationDetailsVerified: false,
  donation: {
    bank: [
      {label:"Bank name", value:"Your bank name"},
      {label:"Account title", value:"Fatima Trust (placeholder)"},
      {label:"Account number", value:"XXXX XXXX XXXX"},
      {label:"IBAN", value:"PKXX XXXX XXXX XXXX XXXX XXXX"},
      {label:"Branch / city", value:"To be confirmed"}
    ],
    easypaisa: [
      {label:"Account title", value:"Fatima Trust (placeholder)"},
      {label:"Mobile wallet number", value:"03XX XXX XXXX"}
    ],
    jazzcash: [
      {label:"Account title", value:"Fatima Trust (placeholder)"},
      {label:"Mobile wallet number", value:"03XX XXX XXXX"}
    ]
  },
  social: {youtube:"",facebook:"",instagram:"",linkedin:"",whatsapp:"",x:""},
  // ONLY add Fatima Trust's own social welfare videos, never Majlis videos.
  // Example: { title:"Community food support", description:"Brief description.", url:"https://www.youtube.com/watch?v=YOUR_VIDEO_ID" }
  videos: []
};
