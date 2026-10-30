// models/StoreConfig.js

const mongoose = require("mongoose");

// Sub-links for dropdown menus
const subLinkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    href: { type: String, required: true }
  },
  { _id: false }
);

// Main navigation links with optional badges and child dropdowns
const navLinkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    href: { type: String, required: true },
    badge: { type: String, default: "" },
    children: {
      type: [subLinkSchema],
      default: []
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
    storeName: {
      type: String,
      default: "My Storefront",
      trim: true
    },
    storeEmail: { type: String, default: "" },
    storePassword: { type: String, default: "" },

    // Navbar Configurations (includes dynamic navLinks)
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

    // Hero Section Configurations
    hero: {
      variant: { type: String, default: "banner" },
      title: { type: String, default: "Empowering Small Businesses with Custom Digital Storefronts" },
      subtitle: { type: String, default: "Build, customize, and launch your storefront in minutes." },
      buttonText: { type: String, default: "Get Started Free" }
    },

    // Products Section Configurations
    products: {
      sectionTitle: { type: String, default: "Featured Products & Templates" }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StoreConfig", storeConfigSchema);