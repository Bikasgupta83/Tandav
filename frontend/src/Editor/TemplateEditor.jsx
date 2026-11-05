//Editor/TemplateEditor.jsx

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Storefront from "../Templates/Storefront";
import NavbarPanel from "./NavbarPanel";
import HeroPanel from "./HeroPanel";
import ProductsPanel from "./ProductsPanel";
import AboutPanel from "./AboutPanel";
import TestimonialsPanel from "./TestimonialsPanel";
import FooterPanel from "./FooterPanel";
import CustomSectionPanel from "./CustomSectionPanel";
import ThemePanel from "./ThemePanel";
import SettingsPanel from "./SettingsPanel";
import { AddSectionModal, NewStoreModal, PublishModal } from "./modals";
import { CORE_IDS, configFromDoc, configToPayload } from "./storeConfig";
import { CUSTOM_TYPES, makeCustomSection, nextSectionId } from "./customSectionsConfig";
import { buildStarterDoc } from "./starterTemplates";
import { apiFetch, getStoredUser, isUnauthorized } from "../utils/api";
import { useHistoryState } from "../utils/useHistoryState";

const EMPTY_CONFIG = configFromDoc({});

const PREVIEW_MODES = [
    { id: "responsive", label: "Responsive", width: "max-w-full" },
    { id: "mobile", label: "Mobile (380px)", width: "max-w-[380px]" },
    { id: "tablet", label: "Tablet (768px)", width: "max-w-[768px]" },
    { id: "laptop", label: "Laptop (1024px)", width: "max-w-[1024px]" },
];

const isTypingTarget = (el) => !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);

// ---------------------------------------------------------------------
// one expandable card in the sidebar
// ---------------------------------------------------------------------
function SectionCard({ cardId, title, icon, expanded, onToggle, dim = false, dragHandle = null, dropProps = {}, isDragOver = false, rightControls = null, children }) {
    return (
        <div
            id={`card-${cardId}`}
            {...dropProps}
            className={`rounded-2xl border shadow-sm transition-all duration-200 ${
                isDragOver
                    ? "border-orange-500 bg-orange-50/40 ring-2 ring-orange-200"
                    : expanded
                        ? "border-orange-300 bg-orange-50/10 ring-1 ring-orange-200"
                        : "border-gray-200 bg-white hover:border-orange-200 hover:shadow-md"
            }`}
        >
            <div onClick={onToggle} className="group flex cursor-pointer select-none items-center justify-between rounded-2xl px-3.5 py-3 transition-colors hover:bg-gray-50">
                <div className="flex min-w-0 items-center gap-2.5">
                    {dragHandle}
                    <span className="text-sm" aria-hidden="true">{icon}</span>
                    <span className={`truncate text-xs font-semibold transition-colors ${expanded ? "text-orange-700" : "text-gray-800 group-hover:text-orange-600"} ${dim ? "line-through opacity-45" : ""}`}>{title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                    {rightControls}
                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${expanded ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"}`}>
                        <svg className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                        </svg>
                    </div>
                </div>
            </div>
            {expanded && <div className="animate-fadeIn space-y-3 rounded-b-2xl border-t border-orange-200/50 bg-gray-50/40 p-4">{children}</div>}
        </div>
    );
}

function ToolbarButton({ onClick, disabled, children, title }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            title={title}
            className="rounded-md border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
        >
            {children}
        </button>
    );
}

function CenteredMessage({ title, text, children }) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-50 p-6">
            <div className="max-w-sm rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                <h2 className="text-base font-bold text-gray-900">{title}</h2>
                {text && <p className="mt-2 text-xs text-gray-500">{text}</p>}
                <div className="mt-5 flex justify-center gap-2">{children}</div>
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------
function TemplateEditor() {
    const { storeId } = useParams();
    const navigate = useNavigate();
    const user = getStoredUser();

    // ---- the one editable document (with undo / redo) ----
    const { state: config, set: setConfig, undo, redo, reset, canUndo, canRedo } = useHistoryState(EMPTY_CONFIG);

    // ---- loading + saving ----
    const [loaded, setLoaded] = useState({ id: null, error: "" });
    const [meta, setMeta] = useState({ published: false, slug: "" });
    const [stores, setStores] = useState([]);
    const [savedConfig, setSavedConfig] = useState(null);
    const [failedConfig, setFailedConfig] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const storeIdRef = useRef(storeId);

    // ---- ui state ----
    // The open section is stored in the URL hash (/editor/<id>#hero), so it survives a refresh,
    // can be bookmarked / shared, and follows the browser's back / forward buttons.
    const location = useLocation();
    const hashId = useMemo(() => {
        try {
            return decodeURIComponent(location.hash.replace(/^#/, ""));
        } catch {
            return "";
        }
    }, [location.hash]);
    const validSectionIds = useMemo(() => new Set(["theme", "settings", ...config.sections.map((s) => s.id)]), [config.sections]);
    const activeSection = validSectionIds.has(hashId) ? hashId : null; // unknown ids in the URL are ignored

    const setActiveSection = useCallback(
        (id) => navigate({ pathname: location.pathname, search: location.search, hash: id ? `#${id}` : "" }, { replace: true }),
        [navigate, location.pathname, location.search]
    );
    const [previewMode, setPreviewMode] = useState("responsive");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [leftWidth, setLeftWidth] = useState(420);
    const [modal, setModal] = useState(null); // "newStore" | "addSection" | "publish" | null
    const [modalBusy, setModalBusy] = useState(false);
    const [modalError, setModalError] = useState("");
    const [dragOverIndex, setDragOverIndex] = useState(null);
    const draggedIndex = useRef(null);
    const isResizing = useRef(false);
    const selectionSource = useRef("sidebar");
    const previewScrollRef = useRef(null);
    const sidebarScrollRef = useRef(null);

    const ready = loaded.id === storeId && !loaded.error;
    const dirty = ready && savedConfig !== config;

    useEffect(() => {
        storeIdRef.current = storeId;
    }, [storeId]);

    // ---------- load the store ----------
    useEffect(() => {
        let cancelled = false;

        apiFetch(`/config?storeId=${encodeURIComponent(storeId)}`)
            .then((res) => {
                if (cancelled) return;
                const cfg = configFromDoc(res.data);
                reset(cfg);
                setSavedConfig(cfg);
                setFailedConfig(null);
                setSaveError("");
                setMeta({ published: !!res.data.published, slug: res.data.slug || "" });
                // no section in the URL yet -> start on the navbar
                if (!window.location.hash) navigate({ pathname: window.location.pathname, search: window.location.search, hash: "#navbar" }, { replace: true });
                setLoaded({ id: storeId, error: "" });
            })
            .catch((err) => {
                if (cancelled) return;
                if (isUnauthorized(err)) navigate("/login", { replace: true });
                else setLoaded({ id: storeId, error: err.message });
            });

        return () => {
            cancelled = true;
        };
    }, [storeId, navigate, reset]);

    // list of the user's stores (for the switcher)
    useEffect(() => {
        let cancelled = false;
        apiFetch("/config/all?summary=1")
            .then((res) => !cancelled && setStores(res.data))
            .catch(() => {});
        return () => {
            cancelled = true;
        };
    }, []);

    // ---------- saving ----------
    const save = useCallback(
        async (snapshot) => {
            const idAtStart = storeId;
            setSaving(true);
            setSaveError("");
            try {
                await apiFetch(`/config?storeId=${encodeURIComponent(idAtStart)}`, { method: "PUT", body: configToPayload(snapshot) });
                if (storeIdRef.current !== idAtStart) return; // user switched store while saving
                setSavedConfig(snapshot);
                setFailedConfig(null);
                setStores((prev) => prev.map((s) => (s._id === idAtStart ? { ...s, storeName: snapshot.storeName } : s)));
            } catch (err) {
                if (isUnauthorized(err)) navigate("/login", { replace: true });
                else if (storeIdRef.current === idAtStart) {
                    setSaveError(err.message);
                    setFailedConfig(snapshot);
                }
            } finally {
                setSaving(false);
            }
        },
        [storeId, navigate]
    );

    // auto-save shortly after the last change (and retry on the next edit after a failure)
    useEffect(() => {
        if (!ready || !dirty || saving || failedConfig === config) return;
        const timer = setTimeout(() => save(config), 900);
        return () => clearTimeout(timer);
    }, [ready, dirty, saving, failedConfig, config, save]);

    const saveStatus = saving ? "saving" : failedConfig === config && dirty ? "error" : dirty ? "unsaved" : "saved";

    // make sure nothing is lost before leaving the page
    useEffect(() => {
        if (!dirty && !saving) return;
        const warn = (e) => {
            e.preventDefault();
            e.returnValue = "";
        };
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [dirty, saving]);

    const flush = useCallback(async () => {
        if (ready && savedConfig !== config) await save(config);
    }, [ready, savedConfig, config, save]);

    const goTo = async (path) => {
        await flush();
        navigate(path);
    };

    // ---------- keyboard shortcuts: Ctrl/Cmd + Z, Y, Shift+Z, S ----------
    useEffect(() => {
        const onKey = (e) => {
            if (!(e.ctrlKey || e.metaKey)) return;
            const key = e.key.toLowerCase();
            if (key === "s") {
                e.preventDefault();
                if (ready) save(config);
            } else if (!isTypingTarget(e.target) && key === "z") {
                e.preventDefault();
                if (e.shiftKey) redo();
                else undo();
            } else if (!isTypingTarget(e.target) && key === "y") {
                e.preventDefault();
                redo();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [ready, config, save, undo, redo]);

    // ---------- resizable sidebar ----------
    useEffect(() => {
        const onMove = (e) => {
            if (!isResizing.current) return;
            if (e.clientX > 380 && e.clientX < window.innerWidth - 400) setLeftWidth(e.clientX);
        };
        const onUp = () => {
            isResizing.current = false;
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
    }, []);

    // ---------- scroll the preview to the section that was opened in the sidebar ----------
    useEffect(() => {
        if (!ready || !activeSection) return;
        if (selectionSource.current === "preview") {
            selectionSource.current = "sidebar";
            return;
        }
        const container = previewScrollRef.current;
        const target = document.getElementById(`sec-${activeSection}`);
        if (!container || !target) return;

        // a sticky navbar covers the top of the preview, so stop just below it
        const nav = document.getElementById("sec-navbar");
        const covered = nav && activeSection !== "navbar" && getComputedStyle(nav).position === "sticky" ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - covered;
        container.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, [activeSection, ready]);

    
    useEffect(() => {
        if (!ready || !activeSection) return;
        const box = sidebarScrollRef.current;
        const card = document.getElementById(`card-${activeSection}`);
        if (!box || !card) return;
        const offset = card.getBoundingClientRect().top - box.getBoundingClientRect().top;
        if (offset < 0 || offset > box.clientHeight - 80) box.scrollTo({ top: box.scrollTop + offset - 12, behavior: "smooth" });
    }, [activeSection, ready]);

    // ---------- config setters handed to the panels ----------
    const setSection = useCallback(
        (key) => (updater) =>
            setConfig((prev) => ({ ...prev, [key]: typeof updater === "function" ? updater(prev[key]) : updater })),
        [setConfig]
    );
    const setters = useMemo(
        () => ({
            navbar: setSection("navbar"),
            hero: setSection("hero"),
            products: setSection("products"),
            about: setSection("about"),
            testimonials: setSection("testimonials"),
            footer: setSection("footer"),
            theme: setSection("theme"),
            seo: setSection("seo"),
        }),
        [setSection]
    );
    const setStoreName = (name) => setConfig((prev) => ({ ...prev, storeName: name }));
    const setCustomSection = (id) => (updater) =>
        setConfig((prev) => ({ ...prev, custom: { ...prev.custom, [id]: typeof updater === "function" ? updater(prev.custom[id]) : updater } }));

    // ---------- section operations ----------
    const moveSection = (from, to) =>
        setConfig((prev) => {
            if (to < 0 || to >= prev.sections.length || from === to) return prev;
            const next = [...prev.sections];
            const [moved] = next.splice(from, 1);
            next.splice(to, 0, moved);
            return { ...prev, sections: next };
        });

    const toggleVisibility = (id) =>
        setConfig((prev) => {
            if (id === "navbar") return prev;
            if (CORE_IDS.has(id)) return { ...prev, [id]: { ...prev[id], visible: prev[id].visible === false } };
            const section = prev.custom[id];
            return section ? { ...prev, custom: { ...prev.custom, [id]: { ...section, visible: section.visible === false } } } : prev;
        });

    const renameSection = (id, label) =>
        setConfig((prev) => ({ ...prev, sections: prev.sections.map((s) => (s.id === id ? { ...s, label } : s)) }));

    const insertCustomSection = (entry, cfg, afterId = null) =>
        setConfig((prev) => {
            const sections = [...prev.sections];
            const after = afterId ? sections.findIndex((s) => s.id === afterId) + 1 : -1;
            const footer = sections.findIndex((s) => s.id === "footer");
            const at = after > 0 ? after : footer >= 0 ? footer : sections.length;
            sections.splice(at, 0, entry);
            return { ...prev, sections, custom: { ...prev.custom, [entry.id]: cfg } };
        });

    const addSection = (type, name) => {
        const id = nextSectionId(type, config.sections.map((s) => s.id));
        insertCustomSection({ id, label: name || CUSTOM_TYPES[type].label, type }, makeCustomSection(type));
        setModal(null);
        setActiveSection(id);
    };

    const duplicateSection = (id) => {
        const source = config.custom[id];
        const entry = config.sections.find((s) => s.id === id);
        if (!source || !entry) return;
        const newId = nextSectionId(source.type, config.sections.map((s) => s.id));
        insertCustomSection({ id: newId, label: `${entry.label} copy`, type: source.type }, JSON.parse(JSON.stringify(source)), id);
        setActiveSection(newId);
    };

    const deleteSection = (id) => {
        const entry = config.sections.find((s) => s.id === id);
        if (!entry || CORE_IDS.has(id)) return;
        if (!window.confirm(`Delete the section "${entry.label}"? You can bring it back with Undo.`)) return;
        setConfig((prev) => {
            const custom = { ...prev.custom };
            delete custom[id];
            return { ...prev, sections: prev.sections.filter((s) => s.id !== id), custom };
        });
        setActiveSection(null);
    };

    // ---------- drag and drop (only the grip handle is draggable) ----------
    const onDragStart = (index, e) => {
        draggedIndex.current = index;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(index));
    };
    const onDrop = (target, e) => {
        e.preventDefault();
        if (draggedIndex.current !== null) moveSection(draggedIndex.current, target);
        draggedIndex.current = null;
        setDragOverIndex(null);
    };
    const onDragEnd = () => {
        draggedIndex.current = null;
        setDragOverIndex(null);
    };

    // ---------- stores / publishing ----------
    const createStore = async (name, starterId) => {
        setModalBusy(true);
        setModalError("");
        try {
            await flush();
            const res = await apiFetch("/config/create", { method: "POST", body: { storeName: name, templateId: starterId, initial: buildStarterDoc(starterId) } });
            setModal(null);
            navigate(`/editor/${res.data._id}`);
        } catch (err) {
            if (isUnauthorized(err)) navigate("/login", { replace: true });
            else setModalError(err.message);
        } finally {
            setModalBusy(false);
        }
    };

    const publish = async (published, slug) => {
        setModalBusy(true);
        setModalError("");
        try {
            await flush();
            const res = await apiFetch(`/config/${storeId}/publish`, { method: "PATCH", body: { published, slug } });
            setMeta({ published: !!res.data.published, slug: res.data.slug || "" });
            if (!published) setModal(null);
        } catch (err) {
            if (isUnauthorized(err)) navigate("/login", { replace: true });
            else setModalError(err.message);
        } finally {
            setModalBusy(false);
        }
    };

    const openModal = (name) => {
        setModalError("");
        setModal(name);
    };

    // ---------- sidebar panel for one section ----------
    const renderPanel = (section) => {
        switch (section.id) {
            case "navbar":
                return <NavbarPanel navbar={config.navbar} setNavbar={setters.navbar} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />;
            case "hero":
                return <HeroPanel hero={config.hero} setHero={setters.hero} />;
            case "products":
                return <ProductsPanel cfg={config.products} setCfg={setters.products} />;
            case "about":
                return <AboutPanel cfg={config.about} setCfg={setters.about} />;
            case "testimonials":
                return <TestimonialsPanel cfg={config.testimonials} setCfg={setters.testimonials} />;
            case "footer":
                return <FooterPanel cfg={config.footer} setCfg={setters.footer} />;
            default:
                return config.custom[section.id] ? (
                    <CustomSectionPanel cfg={config.custom[section.id]} setCfg={setCustomSection(section.id)} label={section.label} onRename={(label) => renameSection(section.id, label)} />
                ) : null;
        }
    };

    const isHidden = (id) => {
        if (id === "navbar") return false;
        if (CORE_IDS.has(id)) return config[id]?.visible === false;
        return config.custom[id]?.visible === false;
    };

    // =====================================================================
    if (loaded.error && loaded.id === storeId) {
        return (
            <CenteredMessage title="Could not open this store" text={loaded.error}>
                <button onClick={() => navigate("/dashboard")} className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700 cursor-pointer">Back to dashboard</button>
            </CenteredMessage>
        );
    }
    if (!ready) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-gray-50">
                <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" /> Opening your store...
                </div>
            </div>
        );
    }

    const statusUI = {
        saved: { dot: "bg-emerald-500", text: "Saved" },
        saving: { dot: "bg-amber-400 animate-pulse", text: "Saving..." },
        unsaved: { dot: "bg-amber-400", text: "Unsaved changes" },
        error: { dot: "bg-red-500", text: "Not saved" },
    }[saveStatus];

    const previewWidth = PREVIEW_MODES.find((m) => m.id === previewMode)?.width || "max-w-full";

    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-gray-50">
            {/* ---------------- TOP BAR ---------------- */}
            <header className="z-20 flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4">
                <div className="flex min-w-0 items-center gap-3">
                    <button onClick={() => goTo("/dashboard")} className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-200 hover:text-gray-900 cursor-pointer">← Dashboard</button>
                    <div className="h-4 w-px bg-gray-200" />
                    <span className="hidden text-sm font-bold tracking-tight text-gray-900 sm:inline">Tandav Builder</span>
                    <span className="hidden text-gray-300 sm:inline">/</span>
                    <button onClick={() => setActiveSection("settings")} title="Rename in Settings" className="max-w-[200px] truncate rounded-full border border-orange-100 bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-600 cursor-pointer">
                        {config.storeName}
                    </button>
                    {stores.length > 1 && (
                        <select
                            value={storeId}
                            onChange={(e) => goTo(`/editor/${e.target.value}`)}
                            aria-label="Switch store"
                            className="hidden max-w-[160px] rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700 focus:border-orange-500 focus:outline-none md:block cursor-pointer"
                        >
                            {stores.map((s) => (
                                <option key={s._id} value={s._id}>{s.storeName || "Unnamed store"}</option>
                            ))}
                        </select>
                    )}
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-100 p-0.5">
                        <button onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)" aria-label="Undo" className="rounded px-2 py-1 text-sm text-gray-600 transition hover:bg-white hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer">↶</button>
                        <button onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Y)" aria-label="Redo" className="rounded px-2 py-1 text-sm text-gray-600 transition hover:bg-white hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer">↷</button>
                    </div>

                    <button
                        onClick={() => saveStatus === "error" && save(config)}
                        title={saveError || "All changes are saved automatically"}
                        className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-500"
                    >
                        <span className={`h-2 w-2 rounded-full ${statusUI.dot}`} />
                        <span>{statusUI.text}</span>
                        {saveStatus === "error" && <span className="font-semibold text-red-600 underline cursor-pointer">Retry</span>}
                    </button>

                    <button onClick={() => openModal("newStore")} className="hidden rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 sm:block cursor-pointer">+ New store</button>
                    <button
                        onClick={() => openModal("publish")}
                        className={`rounded-lg px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition cursor-pointer ${meta.published ? "bg-emerald-600 hover:bg-emerald-700" : "bg-gray-900 hover:bg-black"}`}
                    >
                        {meta.published ? "● Live" : "Publish"}
                    </button>
                </div>
            </header>

            <div className="flex w-full flex-1 overflow-hidden">
                {/* ---------------- SIDEBAR ---------------- */}
                <aside style={{ width: `${leftWidth}px` }} className="flex h-full shrink-0 flex-col border-r border-gray-200 bg-white shadow-xs">
                    <div ref={sidebarScrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 [scrollbar-width:thin]">
                        <label className="block px-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">Site</label>
                        <SectionCard cardId="theme" title="Theme (colors & fonts)" icon="🎨" expanded={activeSection === "theme"} onToggle={() => setActiveSection(activeSection === "theme" ? null : "theme")}>
                            <ThemePanel theme={config.theme} setTheme={setters.theme} />
                        </SectionCard>
                        <SectionCard cardId="settings" title="Settings & SEO" icon="⚙️" expanded={activeSection === "settings"} onToggle={() => setActiveSection(activeSection === "settings" ? null : "settings")}>
                            <SettingsPanel storeName={config.storeName} setStoreName={setStoreName} seo={config.seo} setSeo={setters.seo} />
                        </SectionCard>

                        <label className="block px-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">Page sections (drag the grip to reorder)</label>

                        {config.sections.map((section, index) => {
                            const expanded = activeSection === section.id;
                            const isCustom = !CORE_IDS.has(section.id);
                            const hidden = isHidden(section.id);

                            return (
                                <SectionCard
                                    key={section.id}
                                    cardId={section.id}
                                    title={section.label}
                                    icon={isCustom ? "🧩" : "📁"}
                                    expanded={expanded}
                                    dim={hidden}
                                    isDragOver={dragOverIndex === index}
                                    onToggle={() => setActiveSection(expanded ? null : section.id)}
                                    dropProps={{
                                        onDragEnter: () => draggedIndex.current !== null && setDragOverIndex(index),
                                        onDragOver: (e) => {
                                            e.preventDefault();
                                            if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
                                        },
                                        onDrop: (e) => onDrop(index, e),
                                    }}
                                    dragHandle={
                                        <span
                                            draggable
                                            onDragStart={(e) => {
                                                e.stopPropagation();
                                                onDragStart(index, e);
                                            }}
                                            onDragEnd={onDragEnd}
                                            onClick={(e) => e.stopPropagation()}
                                            title="Drag to reorder"
                                            aria-label={`Drag ${section.label} to reorder`}
                                            className="flex cursor-grab items-center justify-center rounded-md p-1.5 text-gray-400 transition-colors hover:bg-orange-50 hover:text-orange-600 active:cursor-grabbing"
                                        >
                                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                {[5, 12, 19].flatMap((y) => [8, 16].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
                                            </svg>
                                        </span>
                                    }
                                    rightControls={
                                        section.id !== "navbar" && (
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleVisibility(section.id);
                                                }}
                                                className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                                                title={hidden ? "Show section" : "Hide section"}
                                                aria-label={hidden ? "Show section" : "Hide section"}
                                            >
                                                {hidden ? (
                                                    <svg className="h-4 w-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a10.07 10.07 0 014.135-5.639m3.097-1.35A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                                                ) : (
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                )}
                                            </button>
                                        )
                                    }
                                >
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <ToolbarButton onClick={() => moveSection(index, index - 1)} disabled={index === 0} title="Move this section up">↑ Up</ToolbarButton>
                                        <ToolbarButton onClick={() => moveSection(index, index + 1)} disabled={index === config.sections.length - 1} title="Move this section down">↓ Down</ToolbarButton>
                                        {isCustom && <ToolbarButton onClick={() => duplicateSection(section.id)} title="Duplicate this section">Duplicate</ToolbarButton>}
                                        {isCustom && <ToolbarButton onClick={() => deleteSection(section.id)} title="Delete this section">Delete</ToolbarButton>}
                                    </div>
                                    {renderPanel(section)}
                                </SectionCard>
                            );
                        })}

                        <button
                            onClick={() => openModal("addSection")}
                            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-gray-300 bg-white py-3 text-xs font-semibold text-gray-600 shadow-2xs transition hover:border-orange-500 hover:text-orange-600 cursor-pointer"
                        >
                            + Add new section
                        </button>
                    </div>
                </aside>

                {/* ---------------- RESIZER ---------------- */}
                <div
                    onMouseDown={(e) => {
                        e.preventDefault();
                        isResizing.current = true;
                    }}
                    className="group flex h-full w-1.5 shrink-0 cursor-col-resize items-center justify-center bg-gray-200 transition-colors hover:bg-orange-500"
                >
                    <div className="h-8 w-0.5 rounded-full bg-gray-400 group-hover:bg-white" />
                </div>

                {/* ---------------- PREVIEW ---------------- */}
                <main className="flex h-full flex-1 flex-col overflow-hidden bg-gray-100">
                    <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 py-2.5 shadow-xs">
                        <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-100 p-1 text-xs font-medium">
                            {PREVIEW_MODES.map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => setPreviewMode(m.id)}
                                    className={`rounded-md px-3 py-1 transition cursor-pointer ${previewMode === m.id ? "bg-white font-semibold text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"}`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>
                        {meta.published && (
                            <a href={`/s/${meta.slug}`} target="_blank" rel="noreferrer" className="shrink-0 text-xs font-semibold text-emerald-700 hover:underline">View live site ↗</a>
                        )}
                    </div>

                    <div ref={previewScrollRef} className="flex-1 overflow-y-auto [scrollbar-width:thin]">
                      <div className="px-6 pt-6">
                        <div className={`mx-auto w-full transition-all duration-300 ${previewWidth}`}>
                            <div className="isolate overflow-clip rounded-2xl border border-gray-200 bg-white shadow-xl">
                                <Storefront
                                    config={config}
                                    editor
                                    activeSection={activeSection}
                                    onSelectSection={(id) => {
                                        if (id !== activeSection) selectionSource.current = "preview";
                                        setActiveSection(id);
                                    }}
                                    isLoggedIn={isLoggedIn}
                                    user={user}
                                    onLogout={() => setIsLoggedIn(false)}
                                />
                            </div>
                            <p className="py-4 text-center text-[11px] text-gray-400">Click any section in the preview to edit it.</p>
                        </div>
                      </div>
                    </div>
                </main>
            </div>

            {modal === "newStore" && <NewStoreModal onClose={() => setModal(null)} onCreate={createStore} busy={modalBusy} error={modalError} />}
            {modal === "addSection" && <AddSectionModal onClose={() => setModal(null)} onAdd={addSection} />}
            {modal === "publish" && <PublishModal store={meta} storeName={config.storeName} busy={modalBusy} error={modalError} onClose={() => setModal(null)} onPublish={publish} />}
        </div>
    );
}

export default TemplateEditor;