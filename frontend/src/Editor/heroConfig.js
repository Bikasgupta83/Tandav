export const HERO_DEFAULTS = {
    variant: "banner",
    title: "Empowering Small Businesses with Custom Digital Storefronts",
    subtitle:
        "Build, customize, and launch your multi-tenant storefront in minutes with automated inventory and secure payments.",
    buttonText: "Get Started Free",
    eyebrow: "Discover the world",
    bgImage: "",
    videoSrc: "",
    poster: "",
    productImg: "",
    avatarSrc: "",
    places: [
        {
            tag: "Mountain in Japan",
            title: "Tokyo Cityscape",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
            image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
        },
        {
            tag: "Beautiful Thailand",
            title: "Beach Province",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
            image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80",
        },
        {
            tag: "Beautiful View",
            title: "Day Light in Morocco",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        },
    ],
};

export const FIELD_DEFS = {
    eyebrow: { label: "Small label above title", type: "text", group: "Text", placeholder: "e.g. New Collection" },
    title: { label: "Headline", type: "textarea", rows: 2, group: "Text" },
    subtitle: { label: "Subtitle", type: "textarea", rows: 3, group: "Text" },
    buttonText: { label: "Button label", type: "text", group: "Text" },
    bgImage: { label: "Background image URL", type: "image", group: "Media", hint: "Leave empty to use the default gradient." },
    videoSrc: { label: "Background video URL (.mp4)", type: "text", group: "Media", hint: "Leave empty to use an animated gradient." },
    poster: { label: "Video poster image URL", type: "image", group: "Media" },
    productImg: { label: "Product image URL", type: "image", group: "Media" },
    avatarSrc: { label: "Profile photo URL", type: "image", group: "Media" },
    places: { label: "Carousel cards", type: "places", group: "Cards" },
};

const TEXT = ["title", "subtitle", "buttonText"];

// layout = wireframe style used in the thumbnail, tone = tint behind it
export const HERO_VARIANTS = [
    { id: "banner",    label: "Banner",         desc: "Classic headline & CTA",     layout: "left",   tone: "from-orange-300 to-amber-200",  fields: TEXT },
    { id: "slider",    label: "Slider",         desc: "Photo + card carousel",      layout: "cards",  tone: "from-sky-400 to-orange-300",    dark: true, fields: ["eyebrow", ...TEXT, "bgImage", "places"] },
    { id: "centered",  label: "Centered",       desc: "Minimal, center-aligned",    layout: "center", tone: "from-gray-300 to-gray-100",     fields: TEXT },
    { id: "split",     label: "Split Screen",   desc: "Text with a side visual",    layout: "split",  tone: "from-orange-200 to-rose-200",   fields: TEXT },
    { id: "gradient",  label: "Gradient",       desc: "Vibrant abstract look",      layout: "center", tone: "from-fuchsia-500 to-indigo-600", dark: true, fields: TEXT },
    { id: "video",     label: "Video",          desc: "Immersive background",       layout: "left",   tone: "from-slate-700 to-orange-700",  dark: true, fields: [...TEXT, "videoSrc", "poster"] },
    { id: "product",   label: "Product Show",   desc: "Spotlight a top product",    layout: "center", tone: "from-amber-200 to-orange-100",  fields: [...TEXT, "productImg"] },
    { id: "portfolio", label: "Portfolio",      desc: "Personal introduction",      layout: "split",  tone: "from-emerald-200 to-sky-200",   fields: [...TEXT, "avatarSrc"] },
    { id: "ecommerce", label: "E-Commerce",     desc: "Sale & product tiles",       layout: "split",  tone: "from-rose-300 to-orange-200",   fields: TEXT },
];