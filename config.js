/**
 * RUSH WEBSITE — Edit everything here.
 * All text, colors, links, and section data load from this file.
 */

window.RUSH_CONFIG = {
  site: {
    name: "YOUR NAME",
    tagline: "YOUR TAGLINE",
    year: 2026,
  },

  colors: {
    bg: "#030208",
    bgSecondary: "#0a0614",
    violet: "#4c1d95",
    violetDeep: "#2e1065",
    purple: "#a855f7",
    purpleGlow: "#c084fc",
    purpleBright: "#e879f9",
    accent: "#7c3aed",
    text: "#f5f3ff",
    textMuted: "#a78bfa",
    glass: "rgba(124, 58, 237, 0.08)",
    glassBorder: "rgba(168, 85, 247, 0.25)",
    gradientStart: "#1e0a3c",
    gradientEnd: "#030208",
  },

  nav: {
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Contact Now", href: "#contact" },
  },

  hero: {
    eyebrow: "BUSINESS WEBSITE TEMPLATE",
    titleLines: ["Here Is Your Business Heading"],
    activeTitleIndex: 0,
    subtitle:
      "You can change this hero text from config.js. Add your business intro, key message, and offer here.",
    buttons: [
      { label: "Our Services", href: "#services", style: "primary" },
      { label: "Get Quote", href: "#contact", style: "secondary" },
    ],
    stats: [],
  },

  about: {
    id: "about",
    label: "ABOUT",
    title: "Here You Can Add Your About Heading",
    intro:
      "This is your about section intro. Replace this with your business story, mission, and what makes you different.",
    paragraphs: [
      "Here you can write detailed information about your company, your background, your team, and your experience in your industry.",
      "You can change all content from config.js: business name, headings, services, reviews, FAQ, contact details, and social links.",
    ],
    highlights: [
      {
        icon: "◈",
        title: "Your USP 01",
        text: "Add your first unique selling point here from config.js.",
      },
      {
        icon: "◎",
        title: "Your USP 02",
        text: "Add your second unique selling point here from config.js.",
      },
      {
        icon: "✦",
        title: "Fully Editable Template",
        text: "All content can be edited from config.js without touching HTML.",
      },
    ],
  },

  services: {
    id: "services",
    label: "OUR SERVICES",
    title: "Here You Can Add Your Service Heading",
    items: [
      {
        icon: "⬢",
        title: "Service Name 01",
        description:
          "You can add services from config.js. Write your service details here.",
      },
      {
        icon: "◇",
        title: "Service Name 02",
        description:
          "You can add services from config.js. Write your service details here.",
      },
      {
        icon: "◉",
        title: "Service Name 03",
        description:
          "You can add services from config.js. Write your service details here.",
      },
      {
        icon: "△",
        title: "Service Name 04",
        description:
          "You can add services from config.js. Write your service details here.",
      },
      {
        icon: "□",
        title: "Service Name 05",
        description:
          "You can add services from config.js. Write your service details here.",
      },
      {
        icon: "◆",
        title: "Service Name 06",
        description:
          "You can add services from config.js. Write your service details here.",
      },
    ],
  },

  gallery: {
    id: "gallery",
    label: "GALLERY",
    title: "Here You Can Add Your Work Gallery",
    items: [
      {
        type: "image",
        title: "Project / Work 01",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        type: "image",
        title: "Project / Work 02",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        type: "image",
        title: "Project / Work 03",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        type: "image",
        title: "Project / Work 04",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        type: "image",
        title: "Project / Work 05",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        type: "image",
        title: "Project / Work 06",
        caption: "Add your project caption here",
        image: "https://images.unsplash.com/photo-1552083940-86877723de7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
    ],
  },

  reviews: {
    id: "reviews",
    label: "TESTIMONIALS",
    title: "Here You Can Add Client Reviews",
    items: [
      {
        name: "Client Name 01",
        role: "Client Role / Company",
        text: "Add your client review here. You can change this testimonial from config.js.",
        avatar: "C1",
      },
      {
        name: "Client Name 02",
        role: "Client Role / Company",
        text: "Add your client review here. You can change this testimonial from config.js.",
        avatar: "C2",
      },
      {
        name: "Client Name 03",
        role: "Client Role / Company",
        text: "Add your client review here. You can change this testimonial from config.js.",
        avatar: "C3",
      },
      {
        name: "Client Name 04",
        role: "Client Role / Company",
        text: "Add your client review here. You can change this testimonial from config.js.",
        avatar: "C4",
      },
    ],
  },

  faq: {
    id: "faq",
    label: "FAQ",
    title: "Here You Can Add Your FAQ",
    items: [
      {
        question: "How do I edit website content?",
        answer:
          "Open config.js and change any text. All sections are connected with config data.",
      },
      {
        question: "Can I add more services or gallery items?",
        answer:
          "Yes. Add new objects in services.items and gallery.items in config.js.",
      },
      {
        question: "Is the website fully responsive?",
        answer:
          "Yes, this template is responsive for mobile, tablet, and desktop.",
      },
      {
        question: "Do I need a server to run this?",
        answer:
          "No. You can open index.html directly, or run on any local server.",
      },
      {
        question: "Can I customize the color theme?",
        answer:
          "Yes. You can change the full color palette from config.js.",
      },
      {
        question: "How do I connect a real contact form?",
        answer:
          "Connect your backend or form service by editing the form handler in app.js.",
      },
    ],
  },

  contact: {
    id: "contact",
    label: "CONTACT",
    title: "Here Is Your Contact Section",
    subtitle: "You can edit all contact details from config.js.",
    phone: "+91 0000000000",
    email: "yourname@gmail.com",
    address: "Orbital Tower, Sector 7-G, Neo Mumbai, Earth-Prime 400001",
    whatsapp: {
      enabled: true,
      number: "910000000000",
      message: "Hello, I want to know more about your services.",
    },
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Your Message",
      submitLabel: "Send Message",
    },
  },

  footer: {
    description:
      "This is your business website template. You can edit all footer content from config.js.",
    social: [
      { platform: "X", iconClass: "fa-brands fa-x-twitter", href: "https://twitter.com" },
      { platform: "Instagram", iconClass: "fa-brands fa-instagram", href: "https://instagram.com" },
      { platform: "LinkedIn", iconClass: "fa-brands fa-linkedin-in", href: "https://linkedin.com" },
      { platform: "YouTube", iconClass: "fa-brands fa-youtube", href: "https://youtube.com" },
    ],
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "© {year} YOUR BUSINESS NAME. All rights reserved.",
  },
};
