export const NAVBAR_DEFAULTS = {
    logoName: "Tandav",
    logoImg: "/logo.png",
    logoColor: "yellow",
    borderColor: "yellow",
    backgroundColor: "white",
    textColor: "gray",
    hoverColor: "orange",
    navPosition: "center",
    navbarSize: "normal",
    borderStyle: "solid",
    navbarPadding: "py-3.5 px-6 sm:px-8",
    navbarMargin: "mt-4",
    showNavLinks: true,
    enableUnderlineAnimation: true,
    showIcons: true,
    isFloatingCapsule: false,
    isCapsuleFluid: false,
    capsuleRadius: "rounded-full",
    capsuleBgColor: "white",
    isGlassmorphic: false,
    showThemeToggle: false,
    enableSearch: false,
    enableCartBadge: false,
    enableAnnouncement: false,
    announcementText: "🎉 Launching Multi-Tenant Storefronts!",
    announcementBgColor: "bg-orange-600",
    announcementTextColor: "text-white",
    announcementLink: "",
    signUpBackgroundColor: "orange",
    signUpColor: "white",
    signUpHoverBackgroundColor: "orange",
    signupRadius: "rounded-full",
    loginBackgroundColor: "orange",
    loginColor: "white",
    loginHoverBackgroundColor: "orange",
    loginRadius: "rounded-full",
    navLinks: [
        { name: "Home", href: "/home", badge: "", children: [] },
        { name: "Products", href: "/products", badge: "Hot", children: [] },
        { name: "About", href: "/about", badge: "", children: [] },
    ],
};

export const COLOR_OPTIONS = [
    "white", "black", "transparent", "gray", "orange", "red",
    "blue", "green", "indigo", "slate", "zinc", "neutral",
    "stone", "amber", "yellow", "rose", "lime", "emerald",
    "teal", "cyan", "sky", "violet", "purple", "fuchsia", "pink",
];

export const BG_OPTIONS = [
    "bg-orange-600", "bg-black", "bg-indigo-600", "bg-blue-600",
    "bg-emerald-600", "bg-rose-600", "bg-purple-600", "bg-slate-800",
];

export const TEXT_COLOR_OPTIONS = ["text-white", "text-yellow-300", "text-orange-200", "text-emerald-300"];

export const POSITION_OPTIONS = [
    { value: "start", label: "Start (Left)" },
    { value: "center", label: "Center" },
    { value: "end", label: "End (Right)" },
];

export const PADDING_OPTIONS = [
    { value: "py-2 px-4", label: "Compact Padding" },
    { value: "py-3.5 px-6 sm:px-8", label: "Standard Padding" },
    { value: "py-5 px-8 sm:px-12", label: "Spacious Padding" },
];

export const MARGIN_OPTIONS = [
    { value: "mt-2", label: "Small Margin (Top 2)" },
    { value: "mt-4", label: "Medium Margin (Top 4)" },
    { value: "mt-8", label: "Large Margin (Top 8)" },
];

export const RADIUS_OPTIONS = [
    { value: "rounded-full", label: "Full Pill" },
    { value: "rounded-3xl", label: "Extra Large (3xl)" },
    { value: "rounded-2xl", label: "Large (2xl)" },
    { value: "rounded-xl", label: "Medium (xl)" },
    { value: "rounded-none", label: "Square" },
];

export const BORDER_STYLE_OPTIONS = [
    { value: "solid", label: "Solid Border" },
    { value: "dashed", label: "Dashed Border" },
    { value: "none", label: "No Border" },
];

// kind = wireframe style in the thumbnail, tone = tint behind it, patch = settings applied on click
export const NAVBAR_PRESETS = [
    {
        id: "classic", label: "Classic Bar", desc: "Full-width, solid white", kind: "classic", tone: "from-gray-300 to-gray-100",
        patch: {
            isFloatingCapsule: false, isCapsuleFluid: false, isGlassmorphic: false,
            backgroundColor: "white", textColor: "gray", hoverColor: "orange",
            borderColor: "gray", borderStyle: "solid",
        },
    },
    {
        id: "capsule", label: "Floating Capsule", desc: "Rounded pill, floats", kind: "capsule", tone: "from-orange-300 to-amber-100",
        patch: {
            isFloatingCapsule: true, isCapsuleFluid: false, capsuleRadius: "rounded-full", isGlassmorphic: false,
            backgroundColor: "white", textColor: "gray", hoverColor: "orange",
            borderColor: "gray", borderStyle: "solid",
        },
    },
    {
        id: "glass", label: "Frosted Glass", desc: "Blurred, see-through", kind: "glass", tone: "from-sky-400 to-fuchsia-300",
        patch: {
            isFloatingCapsule: true, isCapsuleFluid: true, capsuleRadius: "rounded-2xl", isGlassmorphic: true,
            backgroundColor: "white", capsuleBgColor: "orange", textColor: "gray", hoverColor: "orange",
            borderColor: "white", borderStyle: "solid",
        },
    },
    {
        id: "dark", label: "Dark Mode", desc: "Black bar, light text", kind: "dark", tone: "from-slate-700 to-slate-400",
        patch: {
            isFloatingCapsule: false, isCapsuleFluid: false, isGlassmorphic: false,
            backgroundColor: "black", textColor: "white", hoverColor: "orange",
            borderColor: "black", borderStyle: "solid",
        },
    },
    {
        id: "minimal", label: "Minimal", desc: "No background or border", kind: "minimal", tone: "from-amber-100 to-white",
        patch: {
            isFloatingCapsule: false, isCapsuleFluid: false, isGlassmorphic: false,
            backgroundColor: "transparent", textColor: "gray", hoverColor: "orange",
            borderColor: "transparent", borderStyle: "none",
        },
    },
];