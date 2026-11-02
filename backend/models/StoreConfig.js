// models/StoreConfig.js

const mongoose = require("mongoose");

// ---------- Navbar sub-schemas ----------
const subLinkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    href: { type: String, required: true }
  },
  { _id: false }
);

const navLinkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    href: { type: String, required: true },
    badge: { type: String, default: "" },
    children: { type: [subLinkSchema], default: [] }
  },
  { _id: false }
);

// ---------- Hero sub-schema (Slider carousel cards) ----------
const placeSchema = new mongoose.Schema(
  {
    tag: { type: String, default: "" },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" }
  },
  { _id: false }
);

// ---------- Products / Testimonials / Footer sub-schemas ----------
const productItemSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    category: { type: String, default: "" },
    price: { type: String, default: "" },
    image: { type: String, default: "" }
  },
  { _id: false }
);

const reviewItemSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    role: { type: String, default: "" },
    review: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 }
  },
  { _id: false }
);

const footerLinkSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    href: { type: String, default: "/" }
  },
  { _id: false }
);

const socialSchema = new mongoose.Schema(
  {
    platform: { type: String, default: "twitter" },
    url: { type: String, default: "" }
  },
  { _id: false }
);

// ---------- Sections & Pages sub-schemas ----------
const sectionItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true }
  },
  { _id: false }
);

const pageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    href: { type: String, required: true },
    badge: { type: String, default: "" },
    sections: {
      type: [sectionItemSchema],
      default: [
        { id: "navbar", label: "Navbar" },
        { id: "hero", label: "Hero" },
        { id: "products", label: "Products" },
        { id: "about", label: "About" },
        { id: "testimonials", label: "Reviews" },
        { id: "footer", label: "Footer" }
      ]
    }
  },
  { _id: false }
);

const storeConfigSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    storeName: { type: String, default: "My Storefront", trim: true },
    storeEmail: { type: String, default: "" },
    storePassword: { type: String, default: "" },
    templateId: { type: String, default: "" },

    // ---------------- Navbar ----------------
    navbar: {
      logoName: { type: String, default: "Tandav" },
      logoImg: { type: String, default: "/logo.png" },
      logoColor: { type: String, default: "yellow" },
      borderColor: { type: String, default: "yellow" },
      backgroundColor: { type: String, default: "white" },
      textColor: { type: String, default: "gray" },
      hoverColor: { type: String, default: "orange" },
      navPosition: { type: String, default: "center" },
      navbarSize: { type: String, default: "normal" },
      borderStyle: { type: String, default: "solid" },
      navbarPadding: { type: String, default: "py-3.5 px-6 sm:px-8" },
      navbarMargin: { type: String, default: "mt-4" },
      showNavLinks: { type: Boolean, default: true },
      enableUnderlineAnimation: { type: Boolean, default: true },
      showIcons: { type: Boolean, default: true },
      isFloatingCapsule: { type: Boolean, default: false },
      isCapsuleFluid: { type: Boolean, default: false },
      capsuleRadius: { type: String, default: "rounded-full" },
      capsuleBgColor: { type: String, default: "white" },
      isGlassmorphic: { type: Boolean, default: false },
      showThemeToggle: { type: Boolean, default: false },
      enableSearch: { type: Boolean, default: false },
      enableCartBadge: { type: Boolean, default: false },
      enableAnnouncement: { type: Boolean, default: false },
      announcementText: { type: String, default: "🎉 Launching Multi-Tenant Storefronts!" },
      announcementBgColor: { type: String, default: "bg-orange-600" },
      announcementTextColor: { type: String, default: "text-white" },
      announcementLink: { type: String, default: "" },
      signUpBackgroundColor: { type: String, default: "orange" },
      signUpColor: { type: String, default: "white" },
      signUpHoverBackgroundColor: { type: String, default: "orange" },
      signupRadius: { type: String, default: "rounded-full" },
      loginBackgroundColor: { type: String, default: "orange" },
      loginColor: { type: String, default: "white" },
      loginHoverBackgroundColor: { type: String, default: "orange" },
      loginRadius: { type: String, default: "rounded-full" },
      navLinks: {
        type: [navLinkSchema],
        default: [
          { name: "Home", href: "/home", badge: "", children: [] },
          { name: "Products", href: "/products", badge: "Hot", children: [] },
          { name: "About", href: "/about", badge: "", children: [] }
        ]
      }
    },

    // ---------------- Hero ----------------
    hero: {
      variant: { type: String, default: "banner" },
      title: { type: String, default: "Empowering Small Businesses with Custom Digital Storefronts" },
      subtitle: { type: String, default: "Build, customize, and launch your storefront in minutes." },
      buttonText: { type: String, default: "Get Started Free" },
      eyebrow: { type: String, default: "Discover the world" },
      bgImage: { type: String, default: "" },
      videoSrc: { type: String, default: "" },
      poster: { type: String, default: "" },
      productImg: { type: String, default: "" },
      avatarSrc: { type: String, default: "" },
      places: { type: [placeSchema], default: [] }
    },

    // ---------------- Products ----------------
    products: {
      visible: { type: Boolean, default: true },
      sectionTitle: { type: String, default: "Featured Products & Templates" },
      subtitle: { type: String, default: "Hand-picked items our customers love." },
      columns: { type: Number, min: 2, max: 4, default: 3 },
      items: {
        type: [productItemSchema],
        default: [
          { name: "Mill Flour Starter Pouch", category: "Packaging & Goods", price: "₹299", image: "" },
          { name: "Enterprise Storefront Theme", category: "Web Templates", price: "₹1,499", image: "" },
          { name: "Automated Inventory Addon", category: "SaaS Plugins", price: "₹799", image: "" }
        ]
      }
    },

    // ---------------- About ----------------
    about: {
      visible: { type: Boolean, default: true },
      heading: { type: String, default: "About Our Store" },
      description: {
        type: String,
        default:
          "We help small businesses launch beautiful, fast storefronts without writing a single line of code.\n\nEvery template is built to be customized, so your brand always looks like yours."
      },
      image: { type: String, default: "" },
      layout: { type: String, default: "image-left" }
    },

    // ---------------- Testimonials ----------------
    testimonials: {
      visible: { type: Boolean, default: true },
      heading: { type: String, default: "What Our Customers Say" },
      subtitle: { type: String, default: "Real reviews from real shoppers." },
      layout: { type: String, default: "cards" },
      items: {
        type: [reviewItemSchema],
        default: [
          { name: "Aarav Sharma", role: "Verified buyer", review: "Setting up my store took an afternoon. The templates look professional and my customers love them.", rating: 5 },
          { name: "Priya Patel", role: "Boutique owner", review: "Super easy to customize. I changed the colors and products and it felt like my own brand right away.", rating: 5 },
          { name: "Rohan Mehta", role: "Small business owner", review: "Great value and quick support. A few more templates would make it perfect.", rating: 4 }
        ]
      }
    },

    // ---------------- Footer ----------------
    footer: {
      visible: { type: Boolean, default: true },
      useNavbarLogo: { type: Boolean, default: true },
      logoName: { type: String, default: "Tandav" },
      logoImg: { type: String, default: "/logo.png" },
      description: {
        type: String,
        default: "Custom digital storefronts for growing businesses. Build, customize and launch in minutes."
      },
      links: {
        type: [footerLinkSchema],
        default: [
          { name: "Home", href: "/home" },
          { name: "Products", href: "/products" },
          { name: "About", href: "/about" }
        ]
      },
      socials: {
        type: [socialSchema],
        default: [
          { platform: "twitter", url: "https://twitter.com" },
          { platform: "facebook", url: "https://facebook.com" },
          { platform: "instagram", url: "https://instagram.com" }
        ]
      },
      backgroundColor: { type: String, default: "black" },
      copyright: { type: String, default: "© 2026 Tandav. All rights reserved." }
    },

    // ---------------- Sections Order ----------------
    sectionsOrder: {
      type: [sectionItemSchema],
      default: [
        { id: "navbar", label: "Navbar" },
        { id: "hero", label: "Hero" },
        { id: "products", label: "Products" },
        { id: "about", label: "About" },
        { id: "testimonials", label: "Reviews" },
        { id: "footer", label: "Footer" }
      ]
    },

    // ---------------- Pages (Synced with navbar.navLinks) ----------------
    pages: {
      type: [pageSchema],
      default: [
        {
          name: "Home",
          href: "/home",
          badge: "",
          sections: [
            { id: "navbar", label: "Navbar" },
            { id: "hero", label: "Hero" },
            { id: "products", label: "Products" },
            { id: "about", label: "About" },
            { id: "testimonials", label: "Reviews" },
            { id: "footer", label: "Footer" }
          ]
        },
        {
          name: "Products",
          href: "/products",
          badge: "Hot",
          sections: [
            { id: "navbar", label: "Navbar" },
            { id: "hero", label: "Hero" },
            { id: "products", label: "Products" },
            { id: "about", label: "About" },
            { id: "testimonials", label: "Reviews" },
            { id: "footer", label: "Footer" }
          ]
        },
        {
          name: "About",
          href: "/about",
          badge: "",
          sections: [
            { id: "navbar", label: "Navbar" },
            { id: "hero", label: "Hero" },
            { id: "products", label: "Products" },
            { id: "about", label: "About" },
            { id: "testimonials", label: "Reviews" },
            { id: "footer", label: "Footer" }
          ]
        }
      ]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StoreConfig", storeConfigSchema);