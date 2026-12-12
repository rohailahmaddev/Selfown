// Single source of truth for contact details and links. Edit here, not in components.
export const SITE = {
  name: "Rohail Ahmad",
  email: "rohailrao07@gmail.com",
  phone: "+92 327 0782028",
  whatsapp: "https://wa.me/923270782028", // verify this number before publishing
  linkedin: "https://www.linkedin.com/in/rohailahmaddev/",
  github: "https://github.com/rohailahmaddev",
  // Put your own CV at public/Rohail-Ahmad-CV.pdf and set this to "/Rohail-Ahmad-CV.pdf" to show a Download CV button.
  cvUrl: "",
  // Optional: a Formspree / Web3Forms endpoint. Without it, the contact form opens the visitor's email app.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "",
};
