//Editor/TemplateEditor.jsx

import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Templates/Common_Templates/Navbar";
import HeroSection from "../Templates/Common_Templates/Hero/HeroSection";
import Products from "../Templates/Common_Templates/Products";

const API_BASE = "http://localhost:5000/api/config";

// --- DEFAULT VALUES (used to fully reset state whenever a store is loaded) ---
const NAVBAR_DEFAULTS = {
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
        { name: "About", href: "/about", badge: "", children: [] }
    ]
};

const HERO_DEFAULTS = {
    variant: "banner",
    title: "Empowering Small Businesses with Custom Digital Storefronts",
    subtitle: "Build, customize, and launch your multi-tenant storefront in minutes with automated inventory and secure payments.",
    buttonText: "Get Started Free"
};

const PRODUCTS_DEFAULTS = {
    sectionTitle: "Featured Products & Templates"
};

// --- PROFESSIONAL CUSTOM DROPDOWN WITH MINI COLOR SQUARES ---
function CustomDropdown({ value, onChange, options, label, showColorSwatch = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const swatchColorMap = {
        white: "bg-white border border-gray-300",
        black: "bg-black",
        transparent: "bg-gray-100 border border-dashed border-gray-400",
        gray: "bg-gray-500",
        orange: "bg-orange-500",
        red: "bg-red-500",
        blue: "bg-blue-500",
        green: "bg-green-500",
        indigo: "bg-indigo-500",
        slate: "bg-slate-500",
        zinc: "bg-zinc-500",
        neutral: "bg-neutral-500",
        stone: "bg-stone-500",
        amber: "bg-amber-500",
        yellow: "bg-yellow-400",
        rose: "bg-rose-500",
        lime: "bg-lime-500",
        emerald: "bg-emerald-500",
        teal: "bg-teal-500",
        cyan: "bg-cyan-500",
        sky: "bg-sky-500",
        violet: "bg-violet-500",
        purple: "bg-purple-500",
        fuchsia: "bg-fuchsia-500",
        pink: "bg-pink-500",
        "bg-orange-600": "bg-orange-600",
        "bg-black": "bg-black",
        "bg-indigo-600": "bg-indigo-600",
        "bg-blue-600": "bg-blue-600",
        "bg-emerald-600": "bg-emerald-600",
        "bg-rose-600": "bg-rose-600",
        "bg-purple-600": "bg-purple-600",
        "bg-slate-800": "bg-slate-800",
        "text-white": "bg-white border",
        "text-yellow-300": "bg-yellow-300",
        "text-orange-200": "bg-orange-200",
        "text-emerald-300": "bg-emerald-300"
    };

    const currentVal = value?.value || value;

    return (
        <div className="relative" ref={dropdownRef}>
            {label && <label className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 capitalize focus:outline-none focus:border-orange-500 cursor-pointer shadow-xs"
            >
                <div className="flex items-center gap-2.5">
                    {showColorSwatch && (
                        <span className={`w-3.5 h-3.5 rounded-md shadow-xs shrink-0 ${swatchColorMap[currentVal] || "bg-gray-200"}`}></span>
                    )}
                    <span>{currentVal}</span>
                </div>
                <svg className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute z-[999] mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-2xl">
                    {options.map((option) => {
                        const optVal = option.value || option;
                        const optLabel = option.label || option;
                        const isSelected = currentVal === optVal;

                        return (
                            <div
                                key={optVal}
                                onClick={() => {
                                    onChange(optVal);
                                    setIsOpen(false);
                                }}
                                className={`flex items-center justify-between px-3 py-2 text-sm capitalize cursor-pointer transition ${isSelected
                                    ? "bg-orange-50 text-orange-600 font-semibold"
                                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                    }`}
                            >
                                <span>{optLabel}</span>
                                {showColorSwatch && (
                                    <span className={`w-3.5 h-3.5 rounded-md shadow-xs shrink-0 ${swatchColorMap[optVal] || "bg-gray-200"}`}></span>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

// --- ACCORDION GROUP WITH ELEVATED Z-INDEX WHEN OPEN ---
function AccordionGroup({ title, isOpen, onToggle, children }) {
    return (
        <div className={`border border-gray-200 rounded-xl bg-white shadow-xs relative transition-all ${isOpen ? "z-30 ring-1 ring-orange-500/30" : "z-10"}`}>
            <button
                type="button"
                onClick={onToggle}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition cursor-pointer rounded-xl"
            >
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">{title}</span>
                <svg className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && <div className="p-4 space-y-4 border-t border-gray-100 bg-white rounded-b-xl">{children}</div>}
        </div>
    );
}

function TemplateEditor() {
    const navigate = useNavigate();

    // --- MULTI-STORE STATES ---
    const [stores, setStores] = useState([]);
    const [currentStoreId, setCurrentStoreId] = useState(null);
    const [storeNameInput, setStoreNameInput] = useState("My Store");
    const [showNewStoreModal, setShowNewStoreModal] = useState(false);
    const [newStoreName, setNewStoreName] = useState(""); // separate state for the "New Store" modal

    // --- 1. NAVBAR STATES ---
    const [logoName, setLogoName] = useState(NAVBAR_DEFAULTS.logoName);
    const [logoImg, setLogoImg] = useState(NAVBAR_DEFAULTS.logoImg);
    const [logoColor, setLogoColor] = useState(NAVBAR_DEFAULTS.logoColor);
    const [borderColor, setBorderColor] = useState(NAVBAR_DEFAULTS.borderColor);
    const [backgroundColor, setBackgroundColor] = useState(NAVBAR_DEFAULTS.backgroundColor);
    const [textColor, setTextColor] = useState(NAVBAR_DEFAULTS.textColor);
    const [hoverColor, setHoverColor] = useState(NAVBAR_DEFAULTS.hoverColor);
    const [navPosition, setNavPosition] = useState(NAVBAR_DEFAULTS.navPosition);

    // Layout sizing/border/padding/margin states
    const [navbarSize, setNavbarSize] = useState(NAVBAR_DEFAULTS.navbarSize);
    const [borderStyle, setBorderStyle] = useState(NAVBAR_DEFAULTS.borderStyle);
    const [navbarPadding, setNavbarPadding] = useState(NAVBAR_DEFAULTS.navbarPadding);
    const [navbarMargin, setNavbarMargin] = useState(NAVBAR_DEFAULTS.navbarMargin);

    // Feature Checkboxes & Options
    const [showNavLinks, setShowNavLinks] = useState(NAVBAR_DEFAULTS.showNavLinks);
    const [enableUnderlineAnimation, setEnableUnderlineAnimation] = useState(NAVBAR_DEFAULTS.enableUnderlineAnimation);
    const [showIcons, setShowIcons] = useState(NAVBAR_DEFAULTS.showIcons);
    const [isFloatingCapsule, setIsFloatingCapsule] = useState(NAVBAR_DEFAULTS.isFloatingCapsule);
    const [isCapsuleFluid, setIsCapsuleFluid] = useState(NAVBAR_DEFAULTS.isCapsuleFluid);
    const [capsuleRadius, setCapsuleRadius] = useState(NAVBAR_DEFAULTS.capsuleRadius);
    const [capsuleBgColor, setCapsuleBgColor] = useState(NAVBAR_DEFAULTS.capsuleBgColor);
    const [isGlassmorphic, setIsGlassmorphic] = useState(NAVBAR_DEFAULTS.isGlassmorphic);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [showThemeToggle, setShowThemeToggle] = useState(NAVBAR_DEFAULTS.showThemeToggle);
    const [enableSearch, setEnableSearch] = useState(NAVBAR_DEFAULTS.enableSearch);
    const [enableCartBadge, setEnableCartBadge] = useState(NAVBAR_DEFAULTS.enableCartBadge);

    // Announcement Ticker Customization States
    const [enableAnnouncement, setEnableAnnouncement] = useState(NAVBAR_DEFAULTS.enableAnnouncement);
    const [announcementText, setAnnouncementText] = useState("🎉 Launching Multi-Tenant Storefronts! Get 50% Off Today.");
    const [announcementBgColor, setAnnouncementBgColor] = useState(NAVBAR_DEFAULTS.announcementBgColor);
    const [announcementTextColor, setAnnouncementTextColor] = useState(NAVBAR_DEFAULTS.announcementTextColor);
    const [announcementLink, setAnnouncementLink] = useState(NAVBAR_DEFAULTS.announcementLink);

    // Sign Up & Login Button States
    const [signUpBackgroundColor, setSignUpBackgroundColor] = useState(NAVBAR_DEFAULTS.signUpBackgroundColor);
    const [signUpColor, setSignUpColor] = useState(NAVBAR_DEFAULTS.signUpColor);
    const [signUpHoverBackgroundColor, setSignUpHoverBackgroundColor] = useState(NAVBAR_DEFAULTS.signUpHoverBackgroundColor);
    const [signupRadius, setSignupRadius] = useState(NAVBAR_DEFAULTS.signupRadius);
    const [loginBackgroundColor, setLoginBackgroundColor] = useState(NAVBAR_DEFAULTS.loginBackgroundColor);
    const [loginColor, setLoginColor] = useState(NAVBAR_DEFAULTS.loginColor);
    const [loginHoverBackgroundColor, setLoginHoverBackgroundColor] = useState(NAVBAR_DEFAULTS.loginHoverBackgroundColor);
    const [loginRadius, setLoginRadius] = useState(NAVBAR_DEFAULTS.loginRadius);

    const [navLinks, setNavLinks] = useState([
        { name: "Home", href: "/home", badge: "", children: [] },
        {
            name: "Products",
            href: "/products",
            badge: "Hot",
            children: [
                { name: "Electronics", href: "/products/electronics" },
                { name: "Fashion", href: "/products/fashion" }
            ]
        },
        { name: "About", href: "/about", badge: "", children: [] },
    ]);

    const [openAccordion, setOpenAccordion] = useState("features");

    // --- 2. HERO STATES ---
    const [heroVariant, setHeroVariant] = useState(HERO_DEFAULTS.variant);
    const [bannerTitle, setBannerTitle] = useState(HERO_DEFAULTS.title);
    const [bannerSubtitle, setBannerSubtitle] = useState(HERO_DEFAULTS.subtitle);
    const [bannerButtonText, setBannerButtonText] = useState(HERO_DEFAULTS.buttonText);

    // --- 3. PRODUCTS STATES ---
    const [sectionTitle, setSectionTitle] = useState(PRODUCTS_DEFAULTS.sectionTitle);
    const [productList] = useState([
        { name: "Mill Flour Starter Pouch", category: "Packaging & Goods", price: "₹299" },
        { name: "Enterprise Storefront Theme", category: "Web Templates", price: "₹1,499" },
        { name: "Automated Inventory Addon", category: "SaaS Plugins", price: "₹799" },
    ]);

    const [activeSection, setActiveSection] = useState("navbar");
    const [previewMode, setPreviewMode] = useState("responsive");

    const [leftWidth, setLeftWidth] = useState(320);
    const isResizing = useRef(false);

    const startResizing = (e) => {
        e.preventDefault();
        isResizing.current = true;
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isResizing.current) return;
            const newWidth = e.clientX;
            if (newWidth > 320 && newWidth < window.innerWidth - 400) {
                setLeftWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            isResizing.current = false;
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);

    // --- SESSION HELPER: clear auth and go to login ---
    const handleUnauthorized = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    // Helper to populate state from loaded DB record.
    // Defaults are spread first so a store with missing fields never keeps
    // values left over from a previously loaded store.
    const loadConfigToState = (cfg) => {
        if (!cfg) return;
        setCurrentStoreId(cfg._id);
        setStoreNameInput(cfg.storeName || "My Store");

        const nb = { ...NAVBAR_DEFAULTS, ...(cfg.navbar || {}) };
        setLogoName(nb.logoName);
        setLogoImg(nb.logoImg);
        setLogoColor(nb.logoColor);
        setBorderColor(nb.borderColor);
        setBackgroundColor(nb.backgroundColor);
        setTextColor(nb.textColor);
        setHoverColor(nb.hoverColor);
        setNavPosition(nb.navPosition);
        setNavbarSize(nb.navbarSize);
        setBorderStyle(nb.borderStyle);
        setNavbarPadding(nb.navbarPadding);
        setNavbarMargin(nb.navbarMargin);
        setShowNavLinks(nb.showNavLinks);
        setEnableUnderlineAnimation(nb.enableUnderlineAnimation);
        setShowIcons(nb.showIcons);
        setIsFloatingCapsule(nb.isFloatingCapsule);
        setIsCapsuleFluid(nb.isCapsuleFluid);
        setCapsuleRadius(nb.capsuleRadius);
        setCapsuleBgColor(nb.capsuleBgColor);
        setIsGlassmorphic(nb.isGlassmorphic);
        setShowThemeToggle(nb.showThemeToggle);
        setEnableSearch(nb.enableSearch);
        setEnableCartBadge(nb.enableCartBadge);
        setEnableAnnouncement(nb.enableAnnouncement);
        setAnnouncementText(nb.announcementText);
        setAnnouncementBgColor(nb.announcementBgColor);
        setAnnouncementTextColor(nb.announcementTextColor);
        setAnnouncementLink(nb.announcementLink);
        setSignUpBackgroundColor(nb.signUpBackgroundColor);
        setSignUpColor(nb.signUpColor);
        setSignUpHoverBackgroundColor(nb.signUpHoverBackgroundColor);
        setSignupRadius(nb.signupRadius);
        setLoginBackgroundColor(nb.loginBackgroundColor);
        setLoginColor(nb.loginColor);
        setLoginHoverBackgroundColor(nb.loginHoverBackgroundColor);
        setLoginRadius(nb.loginRadius);
        setNavLinks(nb.navLinks);

        const hr = { ...HERO_DEFAULTS, ...(cfg.hero || {}) };
        setHeroVariant(hr.variant);
        setBannerTitle(hr.title);
        setBannerSubtitle(hr.subtitle);
        setBannerButtonText(hr.buttonText);

        const pr = { ...PRODUCTS_DEFAULTS, ...(cfg.products || {}) };
        setSectionTitle(pr.sectionTitle);
    };

    // --- FETCH ALL STORES BELONGING TO LOGGED-IN USER ON MOUNT ---
    useEffect(() => {
        const fetchUserStores = async () => {
            const token = localStorage.getItem("token");

            // Not logged in -> send to login page
            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/all`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                // Token missing/expired/invalid
                if (response.status === 401) {
                    handleUnauthorized();
                    return;
                }

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message);
                }

                if (result.success && result.data.length > 0) {
                    setStores(result.data);
                    // Automatically load the user's FIRST store by default
                    loadConfigToState(result.data[0]);
                } else {
                    // If user has zero stores, request a default one to be created
                    const defaultResponse = await fetch(API_BASE, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });

                    if (defaultResponse.status === 401) {
                        handleUnauthorized();
                        return;
                    }

                    const defaultResult = await defaultResponse.json();

                    if (defaultResult.success && defaultResult.data) {
                        setStores([defaultResult.data]);
                        loadConfigToState(defaultResult.data);
                    }
                }
            } catch (error) {
                console.error("Failed to load stores:", error);
            }
        };

        fetchUserStores();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- SWITCH STORE HANDLER ---
    const handleSwitchStore = async (storeId) => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await fetch(`${API_BASE}?storeId=${storeId}`, {
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();
            if (result.success && result.data) {
                loadConfigToState(result.data);
            }
        } catch (err) {
            console.error("Failed to switch store:", err);
        }
    };

    // --- CREATE NEW STORE HANDLER ---
    const handleCreateStore = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ storeName: newStoreName })
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();
            if (result.success && result.data) {
                setStores(prev => [...prev, result.data]);
                loadConfigToState(result.data);
                setNewStoreName("");
                setShowNewStoreModal(false);
            }
        } catch (err) {
            console.error("Failed to create new store:", err);
        }
    };

    // --- DEBOUNCED AUTO-SAVE EFFECT ---
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        const handler = setTimeout(async () => {
            const token = localStorage.getItem("token");
            if (!token || !currentStoreId) return;

            try {
                const payload = {
                    storeName: storeNameInput,
                    navbar: {
                        logoName, logoImg, logoColor, borderColor, backgroundColor,
                        textColor, hoverColor, navPosition, navbarSize, borderStyle,
                        navbarPadding, navbarMargin, showNavLinks, enableUnderlineAnimation,
                        showIcons, isFloatingCapsule, isCapsuleFluid, capsuleRadius,
                        capsuleBgColor, isGlassmorphic, showThemeToggle, enableSearch,
                        enableCartBadge, enableAnnouncement, announcementText,
                        announcementBgColor, announcementTextColor, announcementLink,
                        signUpBackgroundColor, signUpColor, signUpHoverBackgroundColor,
                        signupRadius, loginBackgroundColor, loginColor,
                        loginHoverBackgroundColor, loginRadius, navLinks
                    },
                    hero: {
                        variant: heroVariant,
                        title: bannerTitle,
                        subtitle: bannerSubtitle,
                        buttonText: bannerButtonText
                    },
                    products: {
                        sectionTitle
                    }
                };

                const response = await fetch(`${API_BASE}?storeId=${currentStoreId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                if (response.status === 401) {
                    handleUnauthorized();
                    return;
                }

                if (response.ok) {
                    // Keep the store list (dropdown) in sync with the renamed store
                    setStores(prev =>
                        prev.map(st =>
                            st._id === currentStoreId ? { ...st, storeName: storeNameInput } : st
                        )
                    );
                }
            } catch (err) {
                console.error("Auto-save failed:", err);
            }
        }, 1000);

        return () => clearTimeout(handler);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        currentStoreId, storeNameInput, logoName, logoImg, logoColor, borderColor, backgroundColor, textColor,
        hoverColor, navPosition, navbarSize, borderStyle, navbarPadding, navbarMargin,
        showNavLinks, enableUnderlineAnimation, showIcons, isFloatingCapsule,
        isCapsuleFluid, capsuleRadius, capsuleBgColor, isGlassmorphic, showThemeToggle,
        enableSearch, enableCartBadge, enableAnnouncement, announcementText,
        announcementBgColor, announcementTextColor, announcementLink,
        signUpBackgroundColor, signUpColor, signUpHoverBackgroundColor, signupRadius,
        loginBackgroundColor, loginColor, loginHoverBackgroundColor, loginRadius, navLinks,
        heroVariant, bannerTitle, bannerSubtitle, bannerButtonText, sectionTitle
    ]);

    const addNavLink = () => {
        setNavLinks([...navLinks, { name: "New Link", href: "/", badge: "", children: [] }]);
    };

    const removeNavLink = (index) => {
        setNavLinks(navLinks.filter((_, i) => i !== index));
    };

    const colorOptions = [
        "white", "black", "transparent", "gray", "orange", "red",
        "blue", "green", "indigo", "slate", "zinc", "neutral",
        "stone", "amber", "yellow", "rose", "lime", "emerald",
        "teal", "cyan", "sky", "violet", "purple", "fuchsia", "pink"
    ];

    const bgOptions = [
        "bg-orange-600", "bg-black", "bg-indigo-600", "bg-blue-600",
        "bg-emerald-600", "bg-rose-600", "bg-purple-600", "bg-slate-800"
    ];

    const textColOptions = [
        "text-white", "text-yellow-300", "text-orange-200", "text-emerald-300"
    ];

    const positionOptions = [
        { value: "start", label: "Start (Left)" },
        { value: "center", label: "Center" },
        { value: "end", label: "End (Right)" },
    ];

    const heroVariantOptions = [
        { value: "banner", label: "Banner Hero" },
        { value: "centered", label: "Centered Hero" },
        { value: "split", label: "Split Hero" },
        { value: "gradient", label: "Gradient/Abstract Hero" },
        { value: "video", label: "Video Hero" },
        { value: "product", label: "Product Showcase Hero" },
        { value: "portfolio", label: "Personal/Portfolio Hero" },
        { value: "ecommerce", label: "E-commerce Hero" },
    ];

    const paddingOptions = [
        { value: "py-2 px-4", label: "Compact Padding" },
        { value: "py-3.5 px-6 sm:px-8", label: "Standard Padding" },
        { value: "py-5 px-8 sm:px-12", label: "Spacious Padding" }
    ];

    const marginOptions = [
        { value: "mt-2", label: "Small Margin (Top 2)" },
        { value: "mt-4", label: "Medium Margin (Top 4)" },
        { value: "mt-8", label: "Large Margin (Top 8)" }
    ];

    const radiusOptions = [
        { value: "rounded-full", label: "Full Pill" },
        { value: "rounded-3xl", label: "Extra Large (3xl)" },
        { value: "rounded-2xl", label: "Large (2xl)" },
        { value: "rounded-xl", label: "Medium (xl)" },
        { value: "rounded-none", label: "Square" },
    ];

    const styleOptions = [
        { value: "solid", label: "Solid Border" },
        { value: "dashed", label: "Dashed Border" },
        { value: "none", label: "No Border" }
    ];

    const getPreviewMaxWidth = () => {
        switch (previewMode) {
            case "mobile": return "max-w-[380px]";
            case "tablet": return "max-w-[768px]";
            case "laptop": return "max-w-[1024px]";
            default: return "max-w-full";
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-gray-50">
            {/* LEFT SIDEBAR: Multi-Component Controls */}
            <div
                style={{ width: `${leftWidth}px` }}
                className="flex flex-col h-full border-r border-gray-200 bg-white shadow-sm shrink-0"
            >
                <div className="border-b border-gray-200 px-6 py-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Template Customizer</h2>
                            <p className="text-xs text-gray-500">Multi-Store Website Builder</p>
                        </div>
                    </div>

                    {/* Store Selection Dropdown:
                        The backend only returns the logged-in user's stores, so this never shows
                        other users' stores. It is hidden when the user only has one store. */}
                    {stores.length > 1 && (
                        <div>
                            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Your Stores</label>
                            <select
                                value={currentStoreId || ""}
                                onChange={(e) => handleSwitchStore(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-900 focus:border-orange-500 focus:outline-none"
                            >
                                {stores.map((st) => (
                                    <option key={st._id} value={st._id}>
                                        {st.storeName || "Unnamed Store"}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Editable Current Store Name */}
                    <div>
                        <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Rename Current Store</label>
                        <input
                            type="text"
                            value={storeNameInput}
                            onChange={(e) => setStoreNameInput(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-orange-500 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Section Toggle Tabs */}
                <div className="grid grid-cols-3 border-b border-gray-200 bg-gray-50 p-1 text-xs font-semibold text-gray-600">
                    <button
                        onClick={() => setActiveSection("navbar")}
                        className={`py-2 rounded-md transition cursor-pointer ${activeSection === "navbar" ? "bg-white shadow-xs text-orange-600 font-bold" : "hover:text-gray-900"}`}
                    >
                        Navbar
                    </button>
                    <button
                        onClick={() => setActiveSection("hero")}
                        className={`py-2 rounded-md transition cursor-pointer ${activeSection === "hero" ? "bg-white shadow-xs text-orange-600 font-bold" : "hover:text-gray-900"}`}
                    >
                        Hero
                    </button>
                    <button
                        onClick={() => setActiveSection("products")}
                        className={`py-2 rounded-md transition cursor-pointer ${activeSection === "products" ? "bg-white shadow-xs text-orange-600 font-bold" : "hover:text-gray-900"}`}
                    >
                        Products
                    </button>
                </div>

                {/* Sidebar Scrollable Form Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {/* --- NAVBAR CONTROLS --- */}
                    {activeSection === "navbar" && (
                        <div className="space-y-3 animate-fadeIn">

                            {/* Advanced Features & Ticker */}
                            <AccordionGroup
                                title="Advanced Features & Ticker"
                                isOpen={openAccordion === "features"}
                                onToggle={() => setOpenAccordion(openAccordion === "features" ? "" : "features")}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Show Navigation Links</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={showNavLinks}
                                                onChange={(e) => setShowNavLinks(e.target.checked)}
                                                className="sr-only peer"
                                            />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Show Dark/Light Mode Icon</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={showThemeToggle} onChange={(e) => setShowThemeToggle(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Floating Capsule Style</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={isFloatingCapsule} onChange={(e) => setIsFloatingCapsule(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>

                                    {isFloatingCapsule && (
                                        <div className="space-y-3 bg-gray-50 border border-gray-200 p-3 rounded-lg ml-3">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <span className="block text-xs font-bold text-gray-900">Capsule Fluid Width</span>
                                                    <span className="text-[11px] text-gray-500">Stretch edge-to-edge</span>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={isCapsuleFluid}
                                                        onChange={(e) => setIsCapsuleFluid(e.target.checked)}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                                </label>
                                            </div>

                                            <CustomDropdown
                                                label="Capsule Rounding Property"
                                                value={capsuleRadius}
                                                onChange={setCapsuleRadius}
                                                options={radiusOptions}
                                            />

                                            <CustomDropdown
                                                label="Behind-Capsule Background Color"
                                                value={capsuleBgColor}
                                                onChange={setCapsuleBgColor}
                                                options={colorOptions}
                                                showColorSwatch={true}
                                            />
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Frosted Glass (Blur)</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={isGlassmorphic} onChange={(e) => setIsGlassmorphic(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border border-orange-200 bg-orange-50 p-3">
                                        <div>
                                            <span className="block text-xs font-bold text-orange-900">Simulate Logged-In User</span>
                                            <span className="text-[11px] text-orange-700">Toggles Profile vs Login/Signup</span>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={isLoggedIn} onChange={(e) => setIsLoggedIn(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Enable Quick Search</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={enableSearch} onChange={(e) => setEnableSearch(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <span className="text-xs font-semibold text-gray-800">Enable Shopping Cart</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={enableCartBadge} onChange={(e) => setEnableCartBadge(e.target.checked)} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                        </label>
                                    </div>

                                    <div className="border-t border-gray-100 pt-3 space-y-3">
                                        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                            <div>
                                                <span className="block text-xs font-semibold text-gray-800">Enable Announcement Bar</span>
                                                <span className="text-[11px] text-gray-500">Show ticker at top of page</span>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={enableAnnouncement}
                                                    onChange={(e) => setEnableAnnouncement(e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                            </label>
                                        </div>

                                        {enableAnnouncement && (
                                            <div className="space-y-2 pt-1">
                                                <label className="block text-xs font-semibold text-gray-700">Announcement Ticker Text</label>
                                                <input
                                                    type="text"
                                                    value={announcementText}
                                                    onChange={(e) => setAnnouncementText(e.target.value)}
                                                    className="w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs bg-white"
                                                />
                                                <CustomDropdown
                                                    label="Ticker Background Color"
                                                    value={announcementBgColor}
                                                    onChange={setAnnouncementBgColor}
                                                    options={bgOptions}
                                                    showColorSwatch={true}
                                                />
                                                <CustomDropdown
                                                    label="Ticker Text Color"
                                                    value={announcementTextColor}
                                                    onChange={setAnnouncementTextColor}
                                                    options={textColOptions}
                                                    showColorSwatch={true}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </AccordionGroup>

                            {/* Logo Settings */}
                            <AccordionGroup
                                title="Logo Settings"
                                isOpen={openAccordion === "logo"}
                                onToggle={() => setOpenAccordion(openAccordion === "logo" ? "" : "logo")}
                            >
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Logo Name</label>
                                    <input
                                        type="text"
                                        value={logoName}
                                        onChange={(e) => setLogoName(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
                                    />
                                </div>
                                <CustomDropdown
                                    label="Logo Name Color"
                                    value={logoColor}
                                    onChange={setLogoColor}
                                    options={colorOptions}
                                    showColorSwatch={true}
                                />
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Logo Image URL</label>
                                    <input
                                        type="text"
                                        value={logoImg}
                                        onChange={(e) => setLogoImg(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
                                    />
                                </div>
                            </AccordionGroup>

                            {/* Layout & Positioning */}
                            <AccordionGroup
                                title="Layout & Positioning"
                                isOpen={openAccordion === "layout"}
                                onToggle={() => setOpenAccordion(openAccordion === "layout" ? "" : "layout")}
                            >
                                <CustomDropdown
                                    label="Nav Links Position"
                                    value={navPosition}
                                    onChange={setNavPosition}
                                    options={positionOptions}
                                />
                                <CustomDropdown
                                    label="Navbar Padding"
                                    value={navbarPadding}
                                    onChange={setNavbarPadding}
                                    options={paddingOptions}
                                />
                                <CustomDropdown
                                    label="Navbar Top Margin"
                                    value={navbarMargin}
                                    onChange={setNavbarMargin}
                                    options={marginOptions}
                                />
                                <CustomDropdown
                                    label="Border Style"
                                    value={borderStyle}
                                    onChange={setBorderStyle}
                                    options={styleOptions}
                                />
                            </AccordionGroup>

                            {/* Theme & Colors */}
                            <AccordionGroup
                                title="Theme & Colors"
                                isOpen={openAccordion === "colors"}
                                onToggle={() => setOpenAccordion(openAccordion === "colors" ? "" : "colors")}
                            >
                                <CustomDropdown
                                    label="Border Color"
                                    value={borderColor}
                                    onChange={setBorderColor}
                                    options={colorOptions}
                                    showColorSwatch={true}
                                />
                                <CustomDropdown
                                    label="Background Color"
                                    value={backgroundColor}
                                    onChange={setBackgroundColor}
                                    options={colorOptions}
                                    showColorSwatch={true}
                                />
                                <CustomDropdown
                                    label="Text Color"
                                    value={textColor}
                                    onChange={setTextColor}
                                    options={colorOptions}
                                    showColorSwatch={true}
                                />
                                <CustomDropdown
                                    label="Hover Text Color"
                                    value={hoverColor}
                                    onChange={setHoverColor}
                                    options={colorOptions}
                                    showColorSwatch={true}
                                />
                            </AccordionGroup>

                            {/* Login Button Styling */}
                            {!isLoggedIn && (
                                <>
                                    <AccordionGroup
                                        title="Login Button Styling"
                                        isOpen={openAccordion === "login"}
                                        onToggle={() => setOpenAccordion(openAccordion === "login" ? "" : "login")}
                                    >
                                        <CustomDropdown
                                            label="Login Rounding Property"
                                            value={loginRadius}
                                            onChange={setLoginRadius}
                                            options={radiusOptions}
                                        />
                                        <CustomDropdown label="Background Color" value={loginBackgroundColor} onChange={setLoginBackgroundColor} options={colorOptions} showColorSwatch={true} />
                                        <CustomDropdown label="Text Color" value={loginColor} onChange={setLoginColor} options={colorOptions} showColorSwatch={true} />
                                        <CustomDropdown label="Hover Background Color" value={loginHoverBackgroundColor} onChange={setLoginHoverBackgroundColor} options={colorOptions} showColorSwatch={true} />
                                    </AccordionGroup>

                                    <AccordionGroup
                                        title="Sign Up Button Styling"
                                        isOpen={openAccordion === "auth"}
                                        onToggle={() => setOpenAccordion(openAccordion === "auth" ? "" : "auth")}
                                    >
                                        <CustomDropdown
                                            label="Sign Up Rounding Property"
                                            value={signupRadius}
                                            onChange={setSignupRadius}
                                            options={radiusOptions}
                                        />
                                        <CustomDropdown label="Background Color" value={signUpBackgroundColor} onChange={setSignUpBackgroundColor} options={colorOptions} showColorSwatch={true} />
                                        <CustomDropdown label="Text Color" value={signUpColor} onChange={setSignUpColor} options={colorOptions} showColorSwatch={true} />
                                        <CustomDropdown label="Hover Background Color" value={signUpHoverBackgroundColor} onChange={setSignUpHoverBackgroundColor} options={colorOptions} showColorSwatch={true} />
                                    </AccordionGroup>
                                </>
                            )}

                            {/* Navigation Links */}
                            <AccordionGroup
                                title="Navigation Links"
                                isOpen={openAccordion === "links"}
                                onToggle={() => setOpenAccordion(openAccordion === "links" ? "" : "links")}
                            >
                                <div className="mb-4 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                    <div>
                                        <span className="block text-xs font-semibold text-gray-800">Underline Animation</span>
                                        <span className="text-[11px] text-gray-500">Animate nav links on hover</span>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={enableUnderlineAnimation}
                                            onChange={(e) => setEnableUnderlineAnimation(e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                    </label>
                                </div>

                                <div className="mb-4 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
                                    <div>
                                        <span className="block text-xs font-semibold text-gray-800">Show Icons</span>
                                        <span className="text-[11px] text-gray-500">Auto-display icons based on link names</span>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={showIcons}
                                            onChange={(e) => setShowIcons(e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                                    </label>
                                </div>

                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-gray-500">Manage link items</span>
                                    <button
                                        type="button"
                                        onClick={addNavLink}
                                        className="rounded bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-600 hover:bg-orange-100 transition cursor-pointer"
                                    >
                                        + Add Link
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {navLinks.map((link, index) => {
                                        const hasDropdownEnabled = link.children && link.children.length > 0;

                                        return (
                                            <div key={index} className="rounded-lg border border-gray-200 p-3 bg-gray-50 space-y-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 space-y-2">
                                                        <input
                                                            type="text"
                                                            placeholder="Link Name"
                                                            value={link.name}
                                                            onChange={(e) => {
                                                                const updated = [...navLinks];
                                                                updated[index].name = e.target.value;
                                                                setNavLinks(updated);
                                                            }}
                                                            className="w-full rounded border border-gray-300 px-2 py-1 text-xs bg-white"
                                                        />
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                placeholder="HREF Route"
                                                                value={link.href}
                                                                onChange={(e) => {
                                                                    const updated = [...navLinks];
                                                                    updated[index].href = e.target.value;
                                                                    setNavLinks(updated);
                                                                }}
                                                                className="w-2/3 rounded border border-gray-300 px-2 py-1 text-xs bg-white"
                                                            />
                                                            <input
                                                                type="text"
                                                                placeholder="Badge"
                                                                value={link.badge}
                                                                onChange={(e) => {
                                                                    const updated = [...navLinks];
                                                                    updated[index].badge = e.target.value;
                                                                    setNavLinks(updated);
                                                                }}
                                                                className="w-1/3 rounded border border-gray-300 px-2 py-1 text-xs bg-white"
                                                            />
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeNavLink(index)}
                                                        className="text-gray-400 hover:text-red-600 p-1 transition cursor-pointer"
                                                        title="Remove link"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                <div className="border-t border-gray-200 pt-2.5">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[11px] font-semibold text-gray-700">Enable Sub-menu Dropdown</span>
                                                        <label className="relative inline-flex items-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={hasDropdownEnabled}
                                                                onChange={(e) => {
                                                                    const updated = [...navLinks];
                                                                    if (e.target.checked) {
                                                                        updated[index].children = [{ name: "Sub Link", href: "/" }];
                                                                    } else {
                                                                        updated[index].children = [];
                                                                    }
                                                                    setNavLinks(updated);
                                                                }}
                                                                className="sr-only peer"
                                                            />
                                                            <div className="w-8 h-4 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-orange-600"></div>
                                                        </label>
                                                    </div>

                                                    {hasDropdownEnabled && (
                                                        <div className="mt-3 space-y-2 pl-3 border-l-2 border-orange-300">
                                                            <div className="flex items-center justify-between">
                                                                <span className="text-[10px] font-bold text-gray-500 uppercase">Child Links</span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        const updated = [...navLinks];
                                                                        updated[index].children.push({ name: "New Sub Link", href: "/" });
                                                                        setNavLinks(updated);
                                                                    }}
                                                                    className="text-[10px] bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded hover:bg-orange-200 transition cursor-pointer"
                                                                >
                                                                    + Add Child Link
                                                                </button>
                                                            </div>

                                                            {link.children.map((child, childIndex) => (
                                                                <div key={childIndex} className="flex items-center gap-2">
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Child Name"
                                                                        value={child.name}
                                                                        onChange={(e) => {
                                                                            const updated = [...navLinks];
                                                                            updated[index].children[childIndex].name = e.target.value;
                                                                            setNavLinks(updated);
                                                                        }}
                                                                        className="w-1/2 rounded border border-gray-300 px-2 py-0.5 text-[11px] bg-white"
                                                                    />
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Child Route"
                                                                        value={child.href}
                                                                        onChange={(e) => {
                                                                            const updated = [...navLinks];
                                                                            updated[index].children[childIndex].href = e.target.value;
                                                                            setNavLinks(updated);
                                                                        }}
                                                                        className="w-1/2 rounded border border-gray-300 px-2 py-0.5 text-[11px] bg-white"
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            const updated = [...navLinks];
                                                                            updated[index].children = updated[index].children.filter((_, i) => i !== childIndex);
                                                                            setNavLinks(updated);
                                                                        }}
                                                                        className="text-gray-400 hover:text-red-600 text-xs font-bold px-1"
                                                                        title="Remove child link"
                                                                    >
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </AccordionGroup>
                        </div>
                    )}

                    {/* --- HERO CONTROLS --- */}
                    {activeSection === "hero" && (
                        <div className="space-y-6 animate-fadeIn">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600">Hero Section Layouts</h3>
                            <CustomDropdown
                                label="Select Hero Variant"
                                value={heroVariant}
                                onChange={setHeroVariant}
                                options={heroVariantOptions}
                            />
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Headline Title</label>
                                <textarea
                                    rows={3}
                                    value={bannerTitle}
                                    onChange={(e) => setBannerTitle(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Subtitle Text</label>
                                <textarea
                                    rows={3}
                                    value={bannerSubtitle}
                                    onChange={(e) => setBannerSubtitle(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">CTA Button Label</label>
                                <input
                                    type="text"
                                    value={bannerButtonText}
                                    onChange={(e) => setBannerButtonText(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none"
                                />
                            </div>
                        </div>
                    )}

                    {/* --- PRODUCTS CONTROLS --- */}
                    {activeSection === "products" && (
                        <div className="space-y-6 animate-fadeIn">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600">Products Section Settings</h3>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Section Header Title</label>
                                <input
                                    type="text"
                                    value={sectionTitle}
                                    onChange={(e) => setSectionTitle(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* NEW STORE MODAL */}
            {showNewStoreModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                        <h3 className="text-base font-bold text-gray-900 mb-2">Create New Store Website</h3>
                        <p className="text-xs text-gray-500 mb-4">Give your new website a separate title/brand name.</p>
                        <form onSubmit={handleCreateStore} className="space-y-4">
                            <input
                                type="text"
                                required
                                placeholder="e.g. Fashion Store, Shoe Store"
                                value={newStoreName}
                                onChange={(e) => setNewStoreName(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setNewStoreName("");
                                        setShowNewStoreModal(false);
                                    }}
                                    className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-orange-700"
                                >
                                    Create Website
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* RESIZABLE SPLITTER BAR */}
            <div
                onMouseDown={startResizing}
                className="w-1.5 bg-gray-200 hover:bg-orange-500 cursor-col-resize transition-colors h-full shrink-0 flex items-center justify-center group"
            >
                <div className="w-0.5 h-8 bg-gray-400 rounded-full group-hover:bg-white"></div>
            </div>

            {/* RIGHT PREVIEW PANE */}
            <div className="flex-1 flex flex-col h-full bg-gray-100 overflow-hidden">
                <div className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-3 shadow-xs">
                    <div className="flex items-center gap-4">
                        <div className="flex gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-red-400 inline-block"></span>
                            <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block"></span>
                            <span className="w-3 h-3 rounded-full bg-green-400 inline-block"></span>
                        </div>
                        <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs font-medium">
                            <button
                                onClick={() => setPreviewMode("responsive")}
                                className={`px-3 py-1 rounded-md transition cursor-pointer ${previewMode === "responsive" ? "bg-white shadow-xs text-gray-900 font-semibold" : "text-gray-500 hover:text-gray-900"}`}
                            >
                                Responsive
                            </button>
                            <button
                                onClick={() => setPreviewMode("mobile")}
                                className={`px-3 py-1 rounded-md transition cursor-pointer ${previewMode === "mobile" ? "bg-white shadow-xs text-gray-900 font-semibold" : "text-gray-500 hover:text-gray-900"}`}
                            >
                                Mobile (380px)
                            </button>
                            <button
                                onClick={() => setPreviewMode("tablet")}
                                className={`px-3 py-1 rounded-md transition cursor-pointer ${previewMode === "tablet" ? "bg-white shadow-xs text-gray-900 font-semibold" : "text-gray-500 hover:text-gray-900"}`}
                            >
                                Tablet (768px)
                            </button>
                            <button
                                onClick={() => setPreviewMode("laptop")}
                                className={`px-3 py-1 rounded-md transition cursor-pointer ${previewMode === "laptop" ? "bg-white shadow-xs text-gray-900 font-semibold" : "text-gray-500 hover:text-gray-900"}`}
                            >
                                Laptop (1024px)
                            </button>
                        </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200">
                        Live Preview: {storeNameInput}
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-start">
                    <div className={`transition-all duration-300 w-full ${getPreviewMaxWidth()}`}>
                        <div className={`rounded-2xl shadow-xl border border-gray-200 bg-white overflow-hidden ${darkMode ? "dark bg-neutral-900" : ""}`}>
                            <Navbar
                                logoImg={logoImg}
                                logoName={logoName}
                                logoColor={logoColor}
                                navLinks={navLinks}
                                borderColor={borderColor}
                                backgroundColor={backgroundColor}
                                textColor={textColor}
                                hoverColor={hoverColor}
                                navPosition={navPosition}
                                navbarPadding={navbarPadding}
                                navbarMargin={navbarMargin}
                                borderStyle={borderStyle}
                                showNavLinks={showNavLinks}
                                enableUnderlineAnimation={enableUnderlineAnimation}
                                showIcons={showIcons}
                                isFloatingCapsule={isFloatingCapsule}
                                isCapsuleFluid={isCapsuleFluid}
                                capsuleRadius={capsuleRadius}
                                capsuleBgColor={capsuleBgColor}
                                isGlassmorphic={isGlassmorphic}
                                isLoggedIn={isLoggedIn}
                                darkMode={darkMode}
                                onToggleDarkMode={() => setDarkMode(!darkMode)}
                                showThemeToggle={showThemeToggle}
                                enableSearch={enableSearch}
                                enableCartBadge={enableCartBadge}
                                announcementText={enableAnnouncement ? announcementText : ""}
                                announcementBgColor={announcementBgColor}
                                announcementTextColor={announcementTextColor}
                                announcementLink={announcementLink}
                                signUpBackgroundColor={signUpBackgroundColor}
                                signUpColor={signUpColor}
                                signUpHoverBackgroundColor={signUpHoverBackgroundColor}
                                signupRadius={signupRadius}
                                loginBackgroundColor={loginBackgroundColor}
                                loginColor={loginColor}
                                loginHoverBackgroundColor={loginHoverBackgroundColor}
                                loginRadius={loginRadius}
                            />

                            <HeroSection
                                variant={heroVariant}
                                title={bannerTitle}
                                subtitle={bannerSubtitle}
                                buttonText={bannerButtonText}
                            />

                            <Products
                                sectionTitle={sectionTitle}
                                products={productList}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TemplateEditor;