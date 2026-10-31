//Editor/sectionsConfig.js
//
// Defaults + option lists for the Products, About, Testimonials and Footer tabs.
// Every section has `visible` so the user can hide it from the page.

export const PRODUCTS_DEFAULTS = {
    visible: true,
    sectionTitle: "Featured Products & Templates",
    subtitle: "Hand-picked items our customers love.",
    columns: 3,
    items: [
        { name: "Mill Flour Starter Pouch", category: "Packaging & Goods", price: "₹299", image: "" },
        { name: "Enterprise Storefront Theme", category: "Web Templates", price: "₹1,499", image: "" },
        { name: "Automated Inventory Addon", category: "SaaS Plugins", price: "₹799", image: "" },
    ],
};

export const ABOUT_DEFAULTS = {
    visible: true,
    heading: "About Our Store",
    description:
        "We help small businesses launch beautiful, fast storefronts without writing a single line of code.\n\nEvery template is built to be customized, so your brand always looks like yours.",
    image: "",
    layout: "image-left",
};

export const TESTIMONIALS_DEFAULTS = {
    visible: true,
    heading: "What Our Customers Say",
    subtitle: "Real reviews from real shoppers.",
    layout: "cards",
    items: [
        { name: "Aarav Sharma", role: "Verified buyer", review: "Setting up my store took an afternoon. The templates look professional and my customers love them.", rating: 5 },
        { name: "Priya Patel", role: "Boutique owner", review: "Super easy to customize. I changed the colors and products and it felt like my own brand right away.", rating: 5 },
        { name: "Rohan Mehta", role: "Small business owner", review: "Great value and quick support. A few more templates would make it perfect.", rating: 4 },
    ],
};

export const FOOTER_DEFAULTS = {
    visible: true,
    useNavbarLogo: true,
    logoName: "Tandav",
    logoImg: "/logo.png",
    description: "Custom digital storefronts for growing businesses. Build, customize and launch in minutes.",
    links: [
        { name: "Home", href: "/home" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
    ],
    socials: [
        { platform: "twitter", url: "https://twitter.com" },
        { platform: "facebook", url: "https://facebook.com" },
        { platform: "instagram", url: "https://instagram.com" },
    ],
    backgroundColor: "black",
    copyright: "© 2026 Tandav. All rights reserved.",
};

export const SOCIAL_PLATFORMS = [
    { value: "twitter", label: "Twitter / X" },
    { value: "facebook", label: "Facebook" },
    { value: "instagram", label: "Instagram" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "youtube", label: "YouTube" },
];

export const FOOTER_BG_OPTIONS = [
    { value: "white", label: "White", swatch: "bg-white border border-gray-300" },
    { value: "gray", label: "Light gray", swatch: "bg-gray-200" },
    { value: "black", label: "Black", swatch: "bg-neutral-900" },
    { value: "slate", label: "Slate", swatch: "bg-slate-800" },
    { value: "orange", label: "Orange", swatch: "bg-orange-600" },
    { value: "indigo", label: "Indigo", swatch: "bg-indigo-700" },
    { value: "emerald", label: "Emerald", swatch: "bg-emerald-700" },
    { value: "rose", label: "Rose", swatch: "bg-rose-700" },
];

export const RATING_OPTIONS = [5, 4, 3, 2, 1].map((n) => ({ value: n, label: `${"★".repeat(n)}${"☆".repeat(5 - n)}  (${n})` }));