import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Templates/Common_Templates/Navbar";
import HeroSection from "../Templates/Common_Templates/Hero/HeroSection";
import Products from "../Templates/Common_Templates/Products";
import About from "../Templates/Common_Templates/About";
import Testimonials from "../Templates/Common_Templates/Testimonials";
import Footer from "../Templates/Common_Templates/Footer";
import HeroPanel from "./HeroPanel";
import { HERO_DEFAULTS } from "./heroConfig";
import NavbarPanel from "./NavbarPanel";
import { NAVBAR_DEFAULTS } from "./navbarConfig";
import ProductsPanel from "./ProductsPanel";
import AboutPanel from "./AboutPanel";
import TestimonialsPanel from "./TestimonialsPanel";
import FooterPanel from "./FooterPanel";
import { PRODUCTS_DEFAULTS, ABOUT_DEFAULTS, TESTIMONIALS_DEFAULTS, FOOTER_DEFAULTS } from "./sectionsConfig";

const API_BASE = "http://localhost:5000/api/config";

const INITIAL_SECTIONS = [
    { id: "navbar", label: "Navbar" },
    { id: "hero", label: "Hero" },
    { id: "products", label: "Products" },
    { id: "about", label: "About" },
    { id: "testimonials", label: "Reviews" },
    { id: "footer", label: "Footer" },
];

function TemplateEditor({ templateId }) {
    const navigate = useNavigate();

    // --- MULTI-STORE STATES ---
    const [stores, setStores] = useState([]);
    const [currentStoreId, setCurrentStoreId] = useState(null);
    const [storeNameInput, setStoreNameInput] = useState("My Store");

    // --- SIDEBAR TAB STATE ("sections" | "pages") ---
    const [sidebarTab, setSidebarTab] = useState("sections");

    // --- PAGES STATE (Each page contains its own independent sections layout) ---
    const [pages, setPages] = useState([]);
    const [activePageHref, setActivePageHref] = useState("/home");

    // --- NEW SECTION MODAL STATE ---
    const [showAddSectionModal, setShowAddSectionModal] = useState(false);
    const [newSectionName, setNewSectionName] = useState("");

    // --- DRAG AND DROP REORDER REFS ---
    const draggedItemIndex = useRef(null);
    const [dragOverIndex, setDragOverIndex] = useState(null);

    // --- SAVE STATUS INDICATOR ---
    const [saveStatus, setSaveStatus] = useState("Saved");

    // --- 1. NAVBAR STATE ---
    const [navbar, setNavbar] = useState(NAVBAR_DEFAULTS);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // --- 2. HERO STATE ---
    const [hero, setHero] = useState(HERO_DEFAULTS);

    // --- 3. LOWER SECTIONS ---
    const [productsCfg, setProductsCfg] = useState(PRODUCTS_DEFAULTS);
    const [aboutCfg, setAboutCfg] = useState(ABOUT_DEFAULTS);
    const [testimonialsCfg, setTestimonialsCfg] = useState(TESTIMONIALS_DEFAULTS);
    const [footerCfg, setFooterCfg] = useState(FOOTER_DEFAULTS);

    // By default, expand the first section (navbar)
    const [activeSection, setActiveSection] = useState("navbar");
    const [previewMode, setPreviewMode] = useState("responsive");

    // --- UNDO / REDO HISTORY STATE ---
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const isHistoryAction = useRef(false);

    const [leftWidth, setLeftWidth] = useState(400);
    const isResizing = useRef(false);

    const startResizing = (e) => {
        e.preventDefault();
        isResizing.current = true;
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isResizing.current) return;
            const newWidth = e.clientX;
            if (newWidth > 360 && newWidth < window.innerWidth - 400) {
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

    const handleUnauthorized = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    // Helper to build/sync pages from navbar config while preserving individual page section layouts
    const syncPagesWithNavbar = (navCfg, existingPages = []) => {
        if (!navCfg?.showNavLinks || !Array.isArray(navCfg.navLinks)) {
            return [];
        }

        return navCfg.navLinks
            .filter((link) => link && link.href && link.href.trim() !== "")
            .map((link) => {
                const found = existingPages.find((p) => p.href === link.href);
                return {
                    name: link.name || "Untitled Page",
                    href: link.href,
                    badge: link.badge || "",
                    sections: found?.sections?.length ? found.sections : INITIAL_SECTIONS,
                };
            });
    };

    const loadConfigToState = (cfg) => {
        if (!cfg) return;
        setCurrentStoreId(cfg._id);
        setStoreNameInput(cfg.storeName || "My Store");

        const mergedNavbar = { ...NAVBAR_DEFAULTS, ...(cfg.navbar || {}) };
        setNavbar(mergedNavbar);

        const hr = { ...HERO_DEFAULTS, ...(cfg.hero || {}) };
        setHero({
            ...hr,
            places: hr.places?.length ? hr.places : HERO_DEFAULTS.places,
        });

        setProductsCfg({ ...PRODUCTS_DEFAULTS, ...(cfg.products || {}) });
        setAboutCfg({ ...ABOUT_DEFAULTS, ...(cfg.about || {}) });
        setTestimonialsCfg({ ...TESTIMONIALS_DEFAULTS, ...(cfg.testimonials || {}) });
        setFooterCfg({ ...FOOTER_DEFAULTS, ...(cfg.footer || {}) });

        const syncedPages = syncPagesWithNavbar(mergedNavbar, cfg.pages || []);
        setPages(syncedPages);
        if (syncedPages.length > 0) {
            setActivePageHref(syncedPages[0].href);
        } else {
            setActivePageHref("");
        }
    };

    // Sync pages automatically when navbar navLinks change, keeping user edits intact
    useEffect(() => {
        setPages((prevPages) => {
            const updatedPages = syncPagesWithNavbar(navbar, prevPages);
            if (updatedPages.length > 0 && !updatedPages.some((p) => p.href === activePageHref)) {
                setActivePageHref(updatedPages[0].href);
            } else if (updatedPages.length === 0) {
                setActivePageHref("");
            }
            return updatedPages;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navbar.showNavLinks, navbar.navLinks]);

    // Get active page object safely
    const activePageObj = pages.find((p) => p.href === activePageHref) || {
        name: "Default Page",
        href: activePageHref,
        sections: INITIAL_SECTIONS,
    };

    // Current sections array belongs exclusively to the active page
    const currentSections = activePageObj.sections || INITIAL_SECTIONS;

    // Helper to update sections for the active page specifically
    const updateActivePageSections = (newSectionsOrUpdater) => {
        setPages((prevPages) =>
            prevPages.map((page) => {
                if (page.href === activePageHref) {
                    const nextSections =
                        typeof newSectionsOrUpdater === "function"
                            ? newSectionsOrUpdater(page.sections)
                            : newSectionsOrUpdater;
                    return { ...page, sections: nextSections };
                }
                return page;
            })
        );
    };

    useEffect(() => {
        const fetchUserStores = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/all`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (response.status === 401) {
                    handleUnauthorized();
                    return;
                }

                const result = await response.json();
                if (!response.ok) throw new Error(result.message);

                if (result.success && result.data.length > 0) {
                    setStores(result.data);
                    loadConfigToState(result.data[0]);
                } else {
                    const defaultResponse = await fetch(API_BASE, {
                        headers: { Authorization: `Bearer ${token}` },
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

    // --- CAPTURE STATE FOR UNDO / REDO ---
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) return;
        if (isHistoryAction.current) {
            isHistoryAction.current = false;
            return;
        }

        const currentState = {
            storeNameInput,
            navbar,
            hero,
            productsCfg,
            aboutCfg,
            testimonialsCfg,
            footerCfg,
            pages,
            activePageHref,
        };
        const timer = setTimeout(() => {
            setHistory((prev) => {
                const updated = prev.slice(0, historyIndex + 1);
                return [...updated, currentState];
            });
            setHistoryIndex((prev) => prev + 1);
        }, 300);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [storeNameInput, navbar, hero, productsCfg, aboutCfg, testimonialsCfg, footerCfg, pages, activePageHref]);

    const handleUndo = () => {
        if (historyIndex > 0) {
            isHistoryAction.current = true;
            const targetState = history[historyIndex - 1];
            setStoreNameInput(targetState.storeNameInput);
            setNavbar(targetState.navbar);
            setHero(targetState.hero);
            setProductsCfg(targetState.productsCfg);
            setAboutCfg(targetState.aboutCfg);
            setTestimonialsCfg(targetState.testimonialsCfg);
            setFooterCfg(targetState.footerCfg);
            setPages(targetState.pages || []);
            setActivePageHref(targetState.activePageHref || "/home");
            setHistoryIndex(historyIndex - 1);
        }
    };

    const handleRedo = () => {
        if (historyIndex < history.length - 1) {
            isHistoryAction.current = true;
            const targetState = history[historyIndex + 1];
            setStoreNameInput(targetState.storeNameInput);
            setNavbar(targetState.navbar);
            setHero(targetState.hero);
            setProductsCfg(targetState.productsCfg);
            setAboutCfg(targetState.aboutCfg);
            setTestimonialsCfg(targetState.testimonialsCfg);
            setFooterCfg(targetState.footerCfg);
            setPages(targetState.pages || []);
            setActivePageHref(targetState.activePageHref || "/home");
            setHistoryIndex(historyIndex + 1);
        }
    };

    // --- NATIVE DRAG AND DROP HANDLERS FOR ACTIVE PAGE SECTIONS ---
    const handleDragStart = (index, e) => {
        draggedItemIndex.current = index;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", currentSections[index].id);
    };

    const handleDragEnter = (index) => {
        if (draggedItemIndex.current === null) return;
        setDragOverIndex(index);
    };

    const handleDrop = (targetIndex, e) => {
        e.preventDefault();

        const sourceIndex = draggedItemIndex.current;
        if (sourceIndex !== null && sourceIndex !== targetIndex) {
            updateActivePageSections((prevSections) => {
                const updatedSections = [...prevSections];
                const [draggedSection] = updatedSections.splice(sourceIndex, 1);
                updatedSections.splice(targetIndex, 0, draggedSection);
                return updatedSections;
            });
        }

        draggedItemIndex.current = null;
        setDragOverIndex(null);
    };

    const handleDragEnd = () => {
        draggedItemIndex.current = null;
        setDragOverIndex(null);
    };

    // --- ADD CUSTOM SECTION TO ACTIVE PAGE HANDLER ---
    const handleAddSection = (e) => {
        e.preventDefault();
        if (!newSectionName.trim()) return;
        const id = newSectionName.toLowerCase().replace(/\s+/g, "-");
        if (currentSections.some((s) => s.id === id)) return;

        setNewSectionName("");
        setShowAddSectionModal(false);

        updateActivePageSections((prev) => [...prev, { id, label: newSectionName }]);
        setActiveSection(id);
    };

    const handleSwitchStore = async (storeId) => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await fetch(`${API_BASE}?storeId=${storeId}`, {
                headers: { Authorization: `Bearer ${token}` },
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

    const getSectionVisibility = (id) => {
        switch (id) {
            case "navbar": return true;
            case "hero": return true;
            case "products": return productsCfg.visible;
            case "about": return aboutCfg.visible;
            case "testimonials": return testimonialsCfg.visible;
            case "footer": return footerCfg.visible;
            default: return true;
        }
    };

    const toggleSectionVisibility = (id, e) => {
        e.stopPropagation();
        switch (id) {
            case "products":
                setProductsCfg((prev) => ({ ...prev, visible: !prev.visible }));
                break;
            case "about":
                setAboutCfg((prev) => ({ ...prev, visible: !prev.visible }));
                break;
            case "testimonials":
                setTestimonialsCfg((prev) => ({ ...prev, visible: !prev.visible }));
                break;
            case "footer":
                setFooterCfg((prev) => ({ ...prev, visible: !prev.visible }));
                break;
            default:
                break;
        }
    };

    // --- DEBOUNCED AUTO-SAVE EFFECT ---
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        setSaveStatus("Saving...");

        const handler = setTimeout(async () => {
            const token = localStorage.getItem("token");
            if (!token || !currentStoreId) return;

            try {
                const payload = {
                    storeName: storeNameInput,
                    navbar,
                    hero,
                    products: productsCfg,
                    about: aboutCfg,
                    testimonials: testimonialsCfg,
                    footer: footerCfg,
                    sectionsOrder: currentSections,
                    pages: navbar.showNavLinks ? pages : [],
                };

                const response = await fetch(`${API_BASE}?storeId=${currentStoreId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                });

                if (response.status === 401) {
                    handleUnauthorized();
                    return;
                }

                if (response.ok) {
                    setSaveStatus("Saved");
                    setStores((prev) =>
                        prev.map((st) =>
                            st._id === currentStoreId ? { ...st, storeName: storeNameInput } : st
                        )
                    );
                } else {
                    setSaveStatus("Error");
                }
            } catch (err) {
                console.error("Auto-save failed:", err);
                setSaveStatus("Error");
            }
        }, 1000);

        return () => clearTimeout(handler);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentStoreId, storeNameInput, navbar, hero, productsCfg, aboutCfg, testimonialsCfg, footerCfg, pages, activePageHref]);

    const getPreviewMaxWidth = () => {
        switch (previewMode) {
            case "mobile": return "max-w-[380px]";
            case "tablet": return "max-w-[768px]";
            case "laptop": return "max-w-[1024px]";
            default: return "max-w-full";
        }
    };

    // --- RENDER DYNAMIC SECTION PANEL FOR ACCORDION DROPDOWN ---
    const renderPanelContent = (id) => {
        switch (id) {
            case "navbar":
                return <NavbarPanel navbar={navbar} setNavbar={setNavbar} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />;
            case "hero":
                return <HeroPanel hero={hero} setHero={setHero} />;
            case "products":
                return <ProductsPanel cfg={productsCfg} setCfg={setProductsCfg} />;
            case "about":
                return <AboutPanel cfg={aboutCfg} setCfg={setAboutCfg} />;
            case "testimonials":
                return <TestimonialsPanel cfg={testimonialsCfg} setCfg={setTestimonialsCfg} />;
            case "footer":
                return <FooterPanel cfg={footerCfg} setCfg={setFooterCfg} />;
            default:
                return <div className="text-xs text-gray-500 py-2">Custom section configuration settings</div>;
        }
    };

    return (
        <div className="flex flex-col h-screen w-full overflow-hidden bg-gray-50">
            {/* PROFESSIONAL TOP HEADER BAR */}
            <header className="h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between shrink-0 z-20">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="text-xs font-semibold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition cursor-pointer"
                    >
                        ← Back
                    </button>
                    <div className="h-4 w-px bg-gray-200"></div>
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 text-sm tracking-tight">Tandav Builder</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100 truncate max-w-[200px]">
                            {storeNameInput}
                        </span>
                    </div>
                </div>

                {/* Undo / Redo & Save status */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-lg border border-gray-200">
                        <button
                            onClick={handleUndo}
                            disabled={historyIndex <= 0}
                            className="p-1.5 text-xs text-gray-600 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                            title="Undo"
                        >
                            ↶
                        </button>
                        <button
                            onClick={handleRedo}
                            disabled={historyIndex >= history.length - 1}
                            className="p-1.5 text-xs text-gray-600 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                            title="Redo"
                        >
                            ↷
                        </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                        <span className={`w-2 h-2 rounded-full ${
                            saveStatus === "Saved" ? "bg-emerald-500" : saveStatus === "Saving..." ? "bg-amber-400 animate-pulse" : "bg-red-500"
                        }`}></span>
                        <span>{saveStatus}</span>
                    </div>

                    <button
                        onClick={() => {
                            if (!currentStoreId) {
                                alert("Please wait for store configuration to load before previewing.");
                                return;
                            }
                            window.open(`/store/${currentStoreId}`, "_blank", "noopener,noreferrer");
                        }}
                        disabled={!currentStoreId}
                        className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg transition shadow-xs cursor-pointer"
                        title="Preview live store in a new tab"
                    >
                        <span>Preview Website</span>
                    </button>
                </div>
            </header>

            <div className="flex flex-1 w-full overflow-hidden">
                {/* LEFT SIDEBAR: With 2 Smoothly Sliding Tabs (Sections Tab & Pages Tab) */}
                <aside
                    style={{ width: `${leftWidth}px` }}
                    className="flex flex-col h-full border-r border-gray-200 bg-white shadow-xs shrink-0 overflow-hidden"
                >
                    {/* Store Switcher Dropdown */}
                    {stores.length > 1 && (
                        <div className="border-b border-gray-200 p-4 bg-gray-50/50 shrink-0">
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Switch Active Store</label>
                            <select
                                value={currentStoreId || ""}
                                onChange={(e) => handleSwitchStore(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-orange-500 focus:outline-none shadow-xs cursor-pointer"
                            >
                                {stores.map((st) => (
                                    <option key={st._id} value={st._id}>
                                        {st.storeName || "Unnamed Store"}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* TWO TABS HEADER WITH SMOOTH SLIDING PILL INDICATOR */}
                    <div className="p-2.5 bg-gray-100/80 border-b border-gray-200 shrink-0">
                        <div className="relative grid grid-cols-2 p-1 bg-gray-200/70 rounded-xl">
                            {/* Animated Sliding Background Pill */}
                            <div
                                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-xs border border-gray-200/80 transition-transform duration-300 ease-out ${
                                    sidebarTab === "pages" ? "translate-x-full" : "translate-x-0"
                                }`}
                            />

                            <button
                                type="button"
                                onClick={() => setSidebarTab("sections")}
                                className={`relative z-10 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-colors duration-200 cursor-pointer ${
                                    sidebarTab === "sections"
                                        ? "text-orange-600"
                                        : "text-gray-500 hover:text-gray-800"
                                }`}
                            >
                                <span>📁</span>
                                <span>Sections</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setSidebarTab("pages")}
                                className={`relative z-10 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-colors duration-200 cursor-pointer ${
                                    sidebarTab === "pages"
                                        ? "text-orange-600"
                                        : "text-gray-500 hover:text-gray-800"
                                }`}
                            >
                                <span>📄</span>
                                <span>Pages</span>
                                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold transition-colors duration-200 ${
                                    sidebarTab === "pages" ? "bg-orange-100 text-orange-700" : "bg-gray-300/70 text-gray-600"
                                }`}>
                                    {navbar.showNavLinks ? pages.length : 0}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* SMOOTH SLIDING TAB PANELS VIEWPORT */}
                    <div className="relative flex-1 w-full overflow-hidden">
                        <div
                            className={`flex h-full w-[200%] transition-transform duration-300 ease-in-out ${
                                sidebarTab === "pages" ? "-translate-x-1/2" : "translate-x-0"
                            }`}
                        >
                            {/* PANEL 1: SECTIONS TAB (Independent per active page) */}
                            <div className="w-1/2 h-full overflow-y-auto p-4 space-y-3">
                                <div className="flex items-center justify-between px-1">
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                        Sections for: <span className="text-orange-600 font-mono">{activePageHref}</span>
                                    </label>
                                </div>

                                {currentSections.map((section, index) => {
                                    const isVisible = getSectionVisibility(section.id);
                                    const isExpanded = activeSection === section.id;

                                    return (
                                        <div
                                            key={section.id}
                                            onDragEnter={() => handleDragEnter(index)}
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
                                            }}
                                            onDrop={(e) => handleDrop(index, e)}
                                            className={`rounded-2xl border transition-all duration-200 overflow-hidden shadow-sm ${
                                                dragOverIndex === index
                                                    ? "border-orange-500 ring-2 ring-orange-200 bg-orange-50/40"
                                                    : isExpanded
                                                    ? "border-orange-300 bg-orange-50/10 ring-1 ring-orange-200"
                                                    : "border-gray-200 bg-white hover:border-orange-200 hover:shadow-md"
                                            }`}
                                        >
                                            {/* Section Accordion Header Bar with Universal Folder Icon */}
                                            <div
                                                onClick={() => setActiveSection(isExpanded ? null : section.id)}
                                                className="group flex items-center justify-between px-3.5 py-3 cursor-pointer select-none hover:bg-gray-50 transition-colors"
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    {/* Dedicated drag handle */}
                                                    <span
                                                        draggable
                                                        onDragStart={(e) => {
                                                            e.stopPropagation();
                                                            handleDragStart(index, e);
                                                        }}
                                                        onDragEnd={handleDragEnd}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex items-center justify-center p-1.5 rounded-md text-gray-400 hover:text-orange-600 hover:bg-orange-50 cursor-grab active:cursor-grabbing transition-colors"
                                                        title="Drag to reorder section"
                                                        aria-label={`Drag ${section.label} to reorder`}
                                                    >
                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                            <circle cx="8" cy="5" r="1.5" />
                                                            <circle cx="16" cy="5" r="1.5" />
                                                            <circle cx="8" cy="12" r="1.5" />
                                                            <circle cx="16" cy="12" r="1.5" />
                                                            <circle cx="8" cy="19" r="1.5" />
                                                            <circle cx="16" cy="19" r="1.5" />
                                                        </svg>
                                                    </span>
                                                    <span className="text-sm" aria-hidden="true">📁</span>
                                                    <span className={`text-xs font-semibold transition-colors ${isExpanded ? "text-orange-700" : "text-gray-800 group-hover:text-orange-600"} ${!isVisible ? "opacity-45 line-through" : ""}`}>
                                                        {section.label}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {section.id !== "navbar" && section.id !== "hero" && (
                                                        <button
                                                            type="button"
                                                            onClick={(e) => toggleSectionVisibility(section.id, e)}
                                                            className="text-gray-400 hover:text-gray-700 p-1 rounded-md transition cursor-pointer hover:bg-gray-100"
                                                            title={isVisible ? "Hide section" : "Show section"}
                                                        >
                                                            {isVisible ? (
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                                </svg>
                                                            ) : (
                                                                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a10.07 10.07 0 014.135-5.639m3.097-1.35A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                                </svg>
                                                            )}
                                                        </button>
                                                    )}

                                                    {/* Animated Dropdown Chevron */}
                                                    <div className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors duration-200 ${
                                                        isExpanded ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                                                    }`}>
                                                        <svg
                                                            className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            viewBox="0 0 24 24"
                                                            aria-hidden="true"
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Expandable Dropdown Professional Content Area */}
                                            {isExpanded && (
                                                <div className="border-t border-orange-200/50 bg-gray-50/40 p-4 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                                                    {renderPanelContent(section.id)}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                {/* Add New Section Button */}
                                <button
                                    onClick={() => {
                                        setActiveSection(null);
                                        setShowAddSectionModal(true);
                                    }}
                                    className="w-full py-3 rounded-2xl border border-dashed border-gray-300 bg-white text-gray-600 hover:border-orange-500 hover:text-orange-600 text-xs font-semibold transition flex items-center justify-center gap-1.5 shadow-2xs mt-3 cursor-pointer"
                                >
                                    <span>+ Add New Section</span>
                                </button>
                            </div>

                            {/* PANEL 2: PAGES TAB (Auto-created from navbar.navLinks if navbar.showNavLinks is true) */}
                            <div className="w-1/2 h-full overflow-y-auto p-4 space-y-3">
                                <div className="flex items-center justify-between px-1">
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                        Store Pages (From Navbar Links)
                                    </label>
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                        navbar.showNavLinks
                                            ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                                            : "bg-gray-100 text-gray-500"
                                    }`}>
                                        {navbar.showNavLinks ? "NavLinks Active" : "NavLinks Disabled"}
                                    </span>
                                </div>

                                {!navbar.showNavLinks ? (
                                    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-6 text-center space-y-2 mt-2">
                                        <div className="text-2xl">🚫</div>
                                        <h4 className="text-xs font-bold text-gray-700">No Pages Available</h4>
                                        <p className="text-[11px] text-gray-500 leading-relaxed">
                                            Navigation links (<code className="text-orange-600 font-mono">showNavLinks</code>) are currently disabled in the Navbar settings. Enable them to generate pages from your navLinks.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setNavbar((prev) => ({ ...prev, showNavLinks: true }));
                                            }}
                                            className="mt-2 inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
                                        >
                                            Enable NavLinks
                                        </button>
                                    </div>
                                ) : pages.length === 0 ? (
                                    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-6 text-center space-y-2 mt-2">
                                        <div className="text-2xl">📭</div>
                                        <h4 className="text-xs font-bold text-gray-700">No Navbar Links Found</h4>
                                        <p className="text-[11px] text-gray-500">
                                            Add links with an <code className="text-orange-600 font-mono">href</code> in the Navbar section to automatically create pages here.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {pages.map((page, idx) => {
                                            const isSelected = activePageHref === page.href;
                                            return (
                                                <div
                                                    key={page.href || idx}
                                                    onClick={() => setActivePageHref(page.href)}
                                                    className={`group flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                                                        isSelected
                                                            ? "border-orange-400 bg-orange-50/60 ring-1 ring-orange-200 shadow-xs"
                                                            : "border-gray-200 bg-white hover:border-orange-200 hover:bg-gray-50/60"
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 ${
                                                            isSelected ? "bg-orange-600 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-orange-100 group-hover:text-orange-600"
                                                        }`}>
                                                            📄
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2">
                                                                <p className={`text-xs font-bold truncate ${isSelected ? "text-orange-900" : "text-gray-800"}`}>
                                                                    {page.name}
                                                                </p>
                                                                {page.badge && (
                                                                    <span className="text-[9px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                                                                        {page.badge}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-[11px] text-gray-400 font-mono truncate">
                                                                {page.href}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActivePageHref(page.href);
                                                            setSidebarTab("sections");
                                                        }}
                                                        className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 bg-white border border-orange-200 hover:bg-orange-50 px-2.5 py-1 rounded-lg transition shrink-0 cursor-pointer"
                                                    >
                                                        Edit Sections →
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* ADD NEW SECTION MODAL */}
                {showAddSectionModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs">
                        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-1">Add New Section</h3>
                            <p className="text-xs text-gray-500 mb-4">Give your new page section a descriptive title.</p>
                            <form onSubmit={handleAddSection} className="space-y-4">
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Gallery, FAQ, Pricing"
                                    value={newSectionName}
                                    onChange={(e) => setNewSectionName(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs text-gray-900 focus:border-orange-500 focus:outline-none"
                                />
                                <div className="flex justify-end gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setNewSectionName("");
                                            setShowAddSectionModal(false);
                                        }}
                                        className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200 cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-orange-700 cursor-pointer"
                                    >
                                        Add Section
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
                <main className="flex-1 flex flex-col h-full bg-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-2.5 shadow-xs shrink-0">
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Active Page:</span>
                            {navbar.showNavLinks && activePageHref ? (
                                <span className="text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-lg font-mono">
                                    {activePageHref}
                                </span>
                            ) : (
                                <span className="text-xs font-medium text-gray-400 italic">None (NavLinks Disabled)</span>
                            )}
                        </div>

                        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs font-medium">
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

                    <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-start">
                        <div className={`transition-all duration-300 w-full ${getPreviewMaxWidth()}`}>
                            <div className="rounded-2xl shadow-xl border border-gray-200 bg-white overflow-hidden">
                                {currentSections.map((sec) => {
                                    if (!getSectionVisibility(sec.id)) return null;
                                    switch (sec.id) {
                                        case "navbar":
                                            return <Navbar key={sec.id} {...navbar} announcementText={navbar.enableAnnouncement ? navbar.announcementText : ""} isLoggedIn={isLoggedIn} />;
                                        case "hero":
                                            return <HeroSection key={sec.id} {...hero} />;
                                        case "products":
                                            return productsCfg.visible && <Products key={sec.id} {...productsCfg} />;
                                        case "about":
                                            return aboutCfg.visible && <About key={sec.id} {...aboutCfg} />;
                                        case "testimonials":
                                            return testimonialsCfg.visible && <Testimonials key={sec.id} {...testimonialsCfg} />;
                                        case "footer":
                                            return footerCfg.visible && <Footer key={sec.id} {...footerCfg} logoName={footerCfg.useNavbarLogo ? navbar.logoName : footerCfg.logoName} logoImg={footerCfg.useNavbarLogo ? navbar.logoImg : footerCfg.logoImg} />;
                                        default:
                                            return (
                                                <div key={sec.id} className="py-12 px-6 text-center border-b border-gray-100 bg-gray-50/50">
                                                    <h3 className="text-sm font-bold text-gray-700">{sec.label} Section</h3>
                                                    <p className="text-xs text-gray-400 mt-1">Custom section placeholder preview</p>
                                                </div>
                                            );
                                    }
                                })}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default TemplateEditor;