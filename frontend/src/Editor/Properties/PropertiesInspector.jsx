import { useEffect, useState } from "react";
import {
    X,
    FileText,
    Palette,
    Layout,
    Code2,
    AlignLeft,
    AlignCenter,
    AlignRight,
    RotateCcw,
    Layers,
    SlidersHorizontal,
    CheckCircle2,
    Image as ImageIcon,
    ExternalLink,
    AlignJustify,
    Trash2,
} from "lucide-react";

const TABS = [
    { id: "content", label: "Content", icon: FileText },
    { id: "style", label: "Style", icon: Palette },
    { id: "layout", label: "Layout", icon: Layout },
    { id: "advanced", label: "Code", icon: Code2 },
];

const IMAGE_FIELDS = new Set([
    "bgImage",
    "avatarSrc",
    "productImg",
    "productImage",
    "logoImg",
    "image",
    "poster",
]);

const BUTTON_FIELDS = new Set([
    "buttonText",
    "secondaryButtonText",
    "tertiaryButtonText",
]);

const SOCIAL_PLATFORMS = [
    { value: "twitter", label: "Twitter / X" },
    { value: "facebook", label: "Facebook" },
    { value: "instagram", label: "Instagram" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "youtube", label: "YouTube" },
];

const QUICK_LINKS = ["#hero", "#products", "#about", "#testimonials", "#footer"];

const MULTILINE_HINTS = ["subtitle", "description", "quote", "bio", "text", "body"];

const FONT_WEIGHTS = [
    { value: "", label: "Default" },
    { value: "400", label: "Regular (400)" },
    { value: "500", label: "Medium (500)" },
    { value: "600", label: "Semibold (600)" },
    { value: "700", label: "Bold (700)" },
    { value: "800", label: "Extra Bold (800)" },
];

const TEXT_TRANSFORMS = [
    { value: "none", label: "Aa" },
    { value: "uppercase", label: "AA" },
    { value: "capitalize", label: "Ab" },
];

const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10";

const labelClass =
    "mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600";

function getByPath(obj, path, fallback = "") {
    if (!obj || !path) return fallback;
    const val = String(path)
        .split(".")
        .reduce((acc, key) => {
            if (acc !== null && acc !== undefined && Object.prototype.hasOwnProperty.call(acc, key)) {
                return acc[key];
            }
            return undefined;
        }, obj);
    return val !== undefined && val !== null ? val : fallback;
}

function setByPath(obj, path, value) {
    if (!path) return obj;
    const keys = String(path).split(".");
    const clone = structuredClone(obj || {});
    let curr = clone;
    for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        const nextKey = keys[i + 1];
        const isNextIndex = /^\d+$/.test(nextKey);
        if (!curr[k] || typeof curr[k] !== "object") {
            curr[k] = isNextIndex ? [] : {};
        }
        curr = curr[k];
    }
    curr[keys[keys.length - 1]] = value;
    return clone;
}

function parseArrayItemPrefix(fieldPath) {
    const match = String(fieldPath || "").match(/^([a-zA-Z0-9_]+)\.(\d+)\.([a-zA-Z0-9_]+)$/);
    if (!match) return null;
    return {
        arrayName: match[1],
        index: Number(match[2]),
        prefix: `${match[1]}.${match[2]}`,
        prop: match[3],
    };
}

export default function PropertiesInspector({
    rightWidth,
    selectedElement,
    activeTab: controlledTab,
    onTabChange,
    config,
    setConfig,
    onClose,
}) {
    const [internalTab, setInternalTab] = useState("content");
    const activeTab = controlledTab || internalTab;
    const setActiveTab = (tabId) => {
        setInternalTab(tabId);
        onTabChange?.(tabId);
    };

    const sectionKey =
        selectedElement?.sectionKey ||
        selectedElement?.sectionId ||
        (typeof selectedElement?.id === "string" && config?.[selectedElement.id]
            ? selectedElement.id
            : "hero");

    const sectionData = config?.[sectionKey] || {};

    const isWholeSectionSelected =
        selectedElement?.type === "section" ||
        selectedElement?.elementName === "section";

    const elementNameValue =
        selectedElement?.elementName ||
        selectedElement?.name ||
        (isWholeSectionSelected ? "section" : "");

    const sectionLabel =
        selectedElement?.elementType ||
        (sectionKey === "hero"
            ? "Hero"
            : sectionKey
                ? sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1)
                : "Element");

    const elementTypeDisplay = elementNameValue
        ? `${elementNameValue} (${sectionLabel})`
        : sectionLabel;

    const clickedPath = selectedElement?.fieldPath || "";
    const platformPath = selectedElement?.platformPath || "";

    const isSocialIconElement =
        Boolean(platformPath) || /^socials\.\d+\.url$/.test(clickedPath);

    const resolvedPlatformPath =
        platformPath ||
        (isSocialIconElement ? clickedPath.replace(/\.url$/, ".platform") : "");

    const isButtonElement =
        !isSocialIconElement &&
        (elementNameValue === "button" || BUTTON_FIELDS.has(clickedPath));

    const isImageElement =
        elementNameValue === "img" ||
        clickedPath.endsWith(".image") ||
        clickedPath.endsWith(".img") ||
        IMAGE_FIELDS.has(clickedPath);

    const hasSpecificTextTarget =
        !isWholeSectionSelected &&
        !isSocialIconElement &&
        !isButtonElement &&
        !isImageElement &&
        Boolean(clickedPath);

    const activeFieldValue = clickedPath
        ? getByPath(sectionData, clickedPath, selectedElement?.value ?? "")
        : "";

    const activePlatformValue = resolvedPlatformPath
        ? getByPath(sectionData, resolvedPlatformPath, selectedElement?.platformValue ?? "twitter")
        : "twitter";

    const buttonLinkPath =
        clickedPath === "buttonText"
            ? "buttonLink"
            : clickedPath === "secondaryButtonText"
                ? "secondaryButtonLink"
                : clickedPath === "tertiaryButtonText"
                    ? "tertiaryButtonLink"
                    : "";

    const buttonTargetPath =
        clickedPath === "buttonText"
            ? "buttonTarget"
            : clickedPath === "secondaryButtonText"
                ? "secondaryButtonTarget"
                : clickedPath === "tertiaryButtonText"
                    ? "tertiaryButtonTarget"
                    : "";

    const activeButtonLinkValue = buttonLinkPath
        ? getByPath(sectionData, buttonLinkPath, "")
        : "";

    const activeButtonTargetValue = buttonTargetPath
        ? getByPath(sectionData, buttonTargetPath, "_self")
        : "_self";

    const imageAltPath = isImageElement
        ? clickedPath.endsWith(".image")
            ? clickedPath.replace(/\.image$/, ".alt")
            : clickedPath.endsWith(".img")
                ? clickedPath.replace(/\.img$/, ".alt")
                : `${clickedPath}Alt`
        : "";

    const imageFitPath = isImageElement ? `imageFitByField.${clickedPath}` : "";

    const activeImageAlt = imageAltPath ? getByPath(sectionData, imageAltPath, "") : "";
    const activeImageFit = imageFitPath
        ? getByPath(sectionData, imageFitPath, "object-cover")
        : "object-cover";

    const isLikelyMultiline = MULTILINE_HINTS.some((hint) =>
        clickedPath.toLowerCase().includes(hint)
    );
    const [useMultiline, setUseMultiline] = useState(isLikelyMultiline);

    useEffect(() => {
        setUseMultiline(isLikelyMultiline);
    }, [clickedPath, isLikelyMultiline]);

    const arrayMeta = parseArrayItemPrefix(clickedPath);
    const arrayItemObj = arrayMeta ? getByPath(sectionData, arrayMeta.prefix, null) : null;
    const siblingEntries =
        arrayItemObj && typeof arrayItemObj === "object" && !Array.isArray(arrayItemObj)
            ? Object.entries(arrayItemObj).filter(
                  ([k, v]) =>
                      k !== arrayMeta.prop &&
                      k !== "platform" &&
                      (typeof v === "string" || typeof v === "number")
              )
            : [];

    const elementStylePath = clickedPath ? `elementStylesByField.${clickedPath}` : "";
    const elStyles = elementStylePath
        ? getByPath(sectionData, elementStylePath, {}) || {}
        : sectionData?.styles || {};

    const updateElementStyle = (prop, value) => {
        if (!prop) return;
        if (elementStylePath) {
            updateSectionPath(`${elementStylePath}.${prop}`, value);
        } else {
            updateSectionPath(`styles.${prop}`, value);
        }
    };

    const [initialElementSnapshot, setInitialElementSnapshot] = useState(null);

    useEffect(() => {
        if (!selectedElement?.fieldPath) {
            setInitialElementSnapshot(null);
            return;
        }
        const secKey = selectedElement.sectionKey || "hero";
        const currentSec = config?.[secKey] || {};
        const currentVal = getByPath(
            currentSec,
            selectedElement.fieldPath,
            selectedElement.value ?? ""
        );
        const currentPlatform = resolvedPlatformPath
            ? getByPath(
                  currentSec,
                  resolvedPlatformPath,
                  selectedElement.platformValue ?? "twitter"
              )
            : undefined;
        const currentLink = buttonLinkPath
            ? getByPath(currentSec, buttonLinkPath, undefined)
            : undefined;
        const currentAlt = imageAltPath
            ? getByPath(currentSec, imageAltPath, undefined)
            : undefined;

        setInitialElementSnapshot({
            key: `${secKey}.${selectedElement.fieldPath}`,
            value: currentVal,
            platform: currentPlatform,
            link: currentLink,
            alt: currentAlt,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedElement?.id, selectedElement?.fieldPath, selectedElement?.sectionKey]);

    const [localCss, setLocalCss] = useState(sectionData?.customCss || "");

    useEffect(() => {
        setLocalCss(sectionData?.customCss || "");
    }, [sectionKey, sectionData?.customCss]);

    const updateSectionPath = (path, value) => {
        if (!sectionKey || !path) return;
        setConfig((prev) => ({
            ...prev,
            [sectionKey]: setByPath(prev?.[sectionKey] || {}, path, value),
        }));
    };

    const updateCss = (value) => {
        setLocalCss(value);
        updateSectionPath("customCss", value);
    };

    const handleReset = () => {
        if (!sectionKey) return;

        if (
            activeTab === "content" &&
            clickedPath &&
            initialElementSnapshot &&
            initialElementSnapshot.key === `${sectionKey}.${clickedPath}`
        ) {
            setConfig((prev) => {
                let updatedSection = setByPath(
                    prev?.[sectionKey] || {},
                    clickedPath,
                    initialElementSnapshot.value
                );
                if (resolvedPlatformPath && initialElementSnapshot.platform !== undefined) {
                    updatedSection = setByPath(
                        updatedSection,
                        resolvedPlatformPath,
                        initialElementSnapshot.platform
                    );
                }
                if (buttonLinkPath && initialElementSnapshot.link !== undefined) {
                    updatedSection = setByPath(
                        updatedSection,
                        buttonLinkPath,
                        initialElementSnapshot.link
                    );
                }
                if (imageAltPath && initialElementSnapshot.alt !== undefined) {
                    updatedSection = setByPath(
                        updatedSection,
                        imageAltPath,
                        initialElementSnapshot.alt
                    );
                }
                return {
                    ...prev,
                    [sectionKey]: updatedSection,
                };
            });
            return;
        }

        if (activeTab === "style") {
            if (elementStylePath) {
                updateSectionPath(elementStylePath, {});
            } else {
                updateSectionPath("styles", {});
            }
            return;
        }

        setConfig((prev) => ({
            ...prev,
            [sectionKey]: {
                ...(prev?.[sectionKey] || {}),
                styles: {},
                layout: {},
                customCss: "",
            },
        }));
        setLocalCss("");
    };

    const layout = sectionData?.layout || {};
    const resetButtonLabel =
        activeTab === "content" && clickedPath
            ? "Reset field"
            : activeTab === "style" && clickedPath
                ? "Reset style"
                : "Reset";

    return (
        <aside
            style={{ width: `${rightWidth}px` }}
            className="z-20 flex h-full min-w-0 shrink-0 flex-col border-l border-slate-200 bg-slate-50/70 backdrop-blur-sm"
        >
            <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm">
                        <SlidersHorizontal size={15} />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-xs font-bold tracking-tight text-slate-900">
                            Inspector
                        </h3>
                        <p className="truncate text-[10px] text-slate-500">
                            {selectedElement ? `${sectionLabel} Block` : "No selection"}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    title="Close panel"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <X size={15} />
                </button>
            </div>

            {!selectedElement ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 shadow-xs">
                        <Layers size={20} />
                    </div>
                    <p className="text-xs font-semibold text-slate-800">
                        Select an element
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                        Click any element on the canvas to inspect its properties.
                    </p>
                </div>
            ) : (
                <>
                    <div className="border-b border-slate-200 bg-white px-4 py-3">
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 px-1.5 font-mono text-[11px] font-bold text-white">
                                    {selectedElement?.elementBadge || elementNameValue || "el"}
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold text-slate-900">
                                        {elementTypeDisplay}
                                    </p>
                                    <p className="truncate font-mono text-[10px] text-slate-500">
                                        {clickedPath
                                            ? `${sectionKey}.${clickedPath}`
                                            : `${sectionKey} (container)`}
                                    </p>
                                </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                                Active
                            </span>
                        </div>

                        <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1">
                            {TABS.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                                            isActive
                                                ? "bg-white text-slate-900 shadow-xs"
                                                : "text-slate-500 hover:text-slate-800"
                                        }`}
                                    >
                                        <Icon size={13} className={isActive ? "text-orange-600" : ""} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto p-3.5 text-xs [scrollbar-width:thin]">
                        {activeTab === "content" && (
                            <>
                                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                    <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Element Identity
                                    </p>
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div>
                                            <label className={labelClass}>Element Name</label>
                                            <input
                                                value={elementNameValue}
                                                readOnly
                                                className={`${inputClass} bg-slate-50 font-mono text-slate-600`}
                                            />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Element Type</label>
                                            <input
                                                value={elementTypeDisplay}
                                                readOnly
                                                className={`${inputClass} bg-slate-50 text-slate-600`}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            Content Fields
                                        </p>
                                        {hasSpecificTextTarget && (
                                            <button
                                                type="button"
                                                onClick={() => setUseMultiline((m) => !m)}
                                                title="Toggle multiline editor"
                                                className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
                                                    useMultiline
                                                        ? "bg-orange-50 text-orange-600 ring-1 ring-orange-200"
                                                        : "text-slate-500 hover:bg-slate-100"
                                                }`}
                                            >
                                                <AlignJustify size={11} />
                                                {useMultiline ? "Multiline" : "Single line"}
                                            </button>
                                        )}
                                    </div>

                                    {isWholeSectionSelected && (
                                        <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-[11px] text-slate-500">
                                            Click any text, heading, card, image, or button on the canvas to fetch and edit its value.
                                        </div>
                                    )}

                                    {isSocialIconElement && (
                                        <div className="space-y-3">
                                            <div>
                                                <label className={labelClass}>Social Icon / Platform</label>
                                                <select
                                                    value={activePlatformValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(
                                                            resolvedPlatformPath,
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                >
                                                    {SOCIAL_PLATFORMS.map((p) => (
                                                        <option key={p.value} value={p.value}>
                                                            {p.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className={labelClass}>Profile URL</label>
                                                <input
                                                    value={activeFieldValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(clickedPath, e.target.value)
                                                    }
                                                    placeholder="https://..."
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {hasSpecificTextTarget && (
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <label className={labelClass}>
                                                    {selectedElement?.label || clickedPath}
                                                </label>
                                                {activeFieldValue && (
                                                    <button
                                                        type="button"
                                                        onClick={() => updateSectionPath(clickedPath, "")}
                                                        title="Clear text"
                                                        className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                                                    >
                                                        <Trash2 size={10} />
                                                        Clear
                                                    </button>
                                                )}
                                            </div>
                                            {useMultiline ? (
                                                <textarea
                                                    rows={3}
                                                    value={activeFieldValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(clickedPath, e.target.value)
                                                    }
                                                    placeholder="Enter text..."
                                                    className={`${inputClass} resize-y leading-relaxed`}
                                                />
                                            ) : (
                                                <input
                                                    value={activeFieldValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(clickedPath, e.target.value)
                                                    }
                                                    placeholder="Enter value"
                                                    className={inputClass}
                                                />
                                            )}
                                        </div>
                                    )}

                                    {isImageElement && (
                                        <div className="space-y-3">
                                            {activeFieldValue ? (
                                                <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                                                    <img
                                                        src={activeFieldValue}
                                                        alt={activeImageAlt || "Preview"}
                                                        className={`h-28 w-full ${activeImageFit}`}
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex h-20 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[11px] text-slate-400">
                                                    <ImageIcon size={16} />
                                                    <span>No image URL set</span>
                                                </div>
                                            )}

                                            <div>
                                                <label className={labelClass}>
                                                    {selectedElement?.label || "Image Source URL"}
                                                </label>
                                                <input
                                                    value={activeFieldValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(clickedPath, e.target.value)
                                                    }
                                                    placeholder="https://images.unsplash.com/..."
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Alt Text</label>
                                                <input
                                                    value={activeImageAlt}
                                                    onChange={(e) =>
                                                        updateSectionPath(imageAltPath, e.target.value)
                                                    }
                                                    placeholder="Describe image for accessibility & SEO"
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
                                                    {[
                                                        ["object-cover", "Cover"],
                                                        ["object-contain", "Contain"],
                                                    ].map(([fitVal, fitLabel]) => (
                                                        <button
                                                            key={fitVal}
                                                            type="button"
                                                            onClick={() =>
                                                                updateSectionPath(imageFitPath, fitVal)
                                                            }
                                                            className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                                                                activeImageFit === fitVal
                                                                    ? "bg-white text-slate-900 shadow-2xs"
                                                                    : "text-slate-500 hover:text-slate-800"
                                                            }`}
                                                        >
                                                            {fitLabel}
                                                        </button>
                                                    ))}
                                                </div>

                                                {activeFieldValue && (
                                                    <button
                                                        type="button"
                                                        onClick={() => updateSectionPath(clickedPath, "")}
                                                        className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100"
                                                    >
                                                        Clear image
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {isButtonElement && (
                                        <div className="space-y-3">
                                            <div>
                                                <label className={labelClass}>
                                                    {selectedElement?.label || "Button Text"}
                                                </label>
                                                <input
                                                    value={activeFieldValue}
                                                    onChange={(e) =>
                                                        updateSectionPath(clickedPath, e.target.value)
                                                    }
                                                    placeholder="Button label"
                                                    className={inputClass}
                                                />
                                            </div>

                                            {buttonLinkPath && (
                                                <div className="space-y-2">
                                                    <label className={labelClass}>Button Link</label>
                                                    <input
                                                        value={activeButtonLinkValue}
                                                        onChange={(e) =>
                                                            updateSectionPath(
                                                                buttonLinkPath,
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="#products or https://..."
                                                        className={inputClass}
                                                    />
                                                    <div className="flex flex-wrap gap-1 pt-0.5">
                                                        {QUICK_LINKS.map((anchor) => (
                                                            <button
                                                                key={anchor}
                                                                type="button"
                                                                onClick={() =>
                                                                    updateSectionPath(
                                                                        buttonLinkPath,
                                                                        anchor
                                                                    )
                                                                }
                                                                className={`cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[10px] transition ${
                                                                    activeButtonLinkValue === anchor
                                                                        ? "border-orange-500 bg-orange-50 font-semibold text-orange-700"
                                                                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                                                                }`}
                                                            >
                                                                {anchor}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {buttonTargetPath && (
                                                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2">
                                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-700">
                                                        <ExternalLink size={12} className="text-slate-400" />
                                                        Open in new tab
                                                    </span>
                                                    <input
                                                        type="checkbox"
                                                        checked={activeButtonTargetValue === "_blank"}
                                                        onChange={(e) =>
                                                            updateSectionPath(
                                                                buttonTargetPath,
                                                                e.target.checked ? "_blank" : "_self"
                                                            )
                                                        }
                                                        className="h-3.5 w-3.5 accent-orange-600"
                                                    />
                                                </label>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {arrayMeta && siblingEntries.length > 0 && (
                                    <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            Card #{arrayMeta.index + 1} Fields ({arrayMeta.arrayName})
                                        </p>
                                        {siblingEntries.map(([propKey, propVal]) => {
                                            const sibPath = `${arrayMeta.prefix}.${propKey}`;
                                            return (
                                                <div key={sibPath}>
                                                    <label className={labelClass}>
                                                        {propKey.charAt(0).toUpperCase() + propKey.slice(1)}
                                                    </label>
                                                    <input
                                                        value={getByPath(sectionData, sibPath, propVal ?? "")}
                                                        onChange={(e) =>
                                                            updateSectionPath(sibPath, e.target.value)
                                                        }
                                                        className={inputClass}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </>
                        )}

                        {activeTab === "style" && (
                            <div className="space-y-4">
                                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                    <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Element Identity
                                    </p>
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div>
                                            <label className={labelClass}>Element Name</label>
                                            <input
                                                value={elementNameValue}
                                                readOnly
                                                className={`${inputClass} bg-slate-50 font-mono text-slate-600`}
                                            />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Element Type</label>
                                            <input
                                                value={elementTypeDisplay}
                                                readOnly
                                                className={`${inputClass} bg-slate-50 text-slate-600`}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3.5 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Style Properties
                                    </p>

                                    {!isImageElement && (
                                        <>
                                            <div className="grid grid-cols-2 gap-2.5">
                                                <div>
                                                    <label className={labelClass}>Font Size</label>
                                                    <input
                                                        value={elStyles.fontSize || ""}
                                                        onChange={(e) =>
                                                            updateElementStyle("fontSize", e.target.value)
                                                        }
                                                        placeholder="14px / 1.25rem"
                                                        className={inputClass}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={labelClass}>Font Weight</label>
                                                    <select
                                                        value={elStyles.fontWeight || ""}
                                                        onChange={(e) =>
                                                            updateElementStyle("fontWeight", e.target.value)
                                                        }
                                                        className={inputClass}
                                                    >
                                                        {FONT_WEIGHTS.map((fw) => (
                                                            <option key={fw.value} value={fw.value}>
                                                                {fw.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className={labelClass}>Text Color</label>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="color"
                                                        value={elStyles.color || "#111827"}
                                                        onChange={(e) =>
                                                            updateElementStyle("color", e.target.value)
                                                        }
                                                        className="h-9 w-10 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                                                    />
                                                    <input
                                                        value={elStyles.color || ""}
                                                        onChange={(e) =>
                                                            updateElementStyle("color", e.target.value)
                                                        }
                                                        placeholder="#111827"
                                                        className={`${inputClass} font-mono uppercase`}
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2.5">
                                                <div>
                                                    <label className={labelClass}>Case</label>
                                                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                                                        {TEXT_TRANSFORMS.map((t) => (
                                                            <button
                                                                key={t.value}
                                                                type="button"
                                                                onClick={() =>
                                                                    updateElementStyle(
                                                                        "textTransform",
                                                                        t.value
                                                                    )
                                                                }
                                                                className={`cursor-pointer rounded-lg py-1 text-[10px] font-bold transition ${
                                                                    (elStyles.textTransform || "none") ===
                                                                    t.value
                                                                        ? "bg-white text-orange-600 shadow-2xs"
                                                                        : "text-slate-500 hover:text-slate-800"
                                                                }`}
                                                            >
                                                                {t.label}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className={labelClass}>Border Radius</label>
                                                    <input
                                                        value={elStyles.borderRadius || ""}
                                                        onChange={(e) =>
                                                            updateElementStyle(
                                                                "borderRadius",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="8px / 9999px"
                                                        className={inputClass}
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {isImageElement && (
                                        <div className="grid grid-cols-2 gap-2.5">
                                            <div>
                                                <label className={labelClass}>Border Radius</label>
                                                <input
                                                    value={elStyles.borderRadius || ""}
                                                    onChange={(e) =>
                                                        updateElementStyle(
                                                            "borderRadius",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="12px / 9999px"
                                                    className={inputClass}
                                                />
                                            </div>
                                            <div>
                                                <label className={labelClass}>Opacity</label>
                                                <input
                                                    value={elStyles.opacity || ""}
                                                    onChange={(e) =>
                                                        updateElementStyle("opacity", e.target.value)
                                                    }
                                                    placeholder="1 / 0.85"
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <label className={labelClass}>Background Color</label>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="color"
                                                value={elStyles.backgroundColor || "#ffffff"}
                                                onChange={(e) =>
                                                    updateElementStyle(
                                                        "backgroundColor",
                                                        e.target.value
                                                    )
                                                }
                                                className="h-9 w-10 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                                            />
                                            <input
                                                value={elStyles.backgroundColor || ""}
                                                onChange={(e) =>
                                                    updateElementStyle(
                                                        "backgroundColor",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="transparent or #f97316"
                                                className={`${inputClass} font-mono`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "layout" && (
                            <div className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    Spacing & Alignment
                                </p>

                                <div className="grid grid-cols-2 gap-2.5">
                                    {[
                                        ["paddingTop", "Padding Top"],
                                        ["paddingBottom", "Padding Bottom"],
                                        ["marginTop", "Margin Top"],
                                        ["marginBottom", "Margin Bottom"],
                                    ].map(([key, label]) => (
                                        <div key={key}>
                                            <label className={labelClass}>{label}</label>
                                            <input
                                                value={layout[key] || ""}
                                                onChange={(e) =>
                                                    updateSectionPath(`layout.${key}`, e.target.value)
                                                }
                                                placeholder="0px"
                                                className={inputClass}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <label className={labelClass}>Alignment</label>
                                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                                        {[
                                            ["left", AlignLeft],
                                            ["center", AlignCenter],
                                            ["right", AlignRight],
                                        ].map(([val, Icon]) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() =>
                                                    updateSectionPath("layout.textAlign", val)
                                                }
                                                className={`flex cursor-pointer items-center justify-center rounded-lg py-1.5 transition ${
                                                    (layout.textAlign || "left") === val
                                                        ? "bg-white text-orange-600 shadow-xs"
                                                        : "text-slate-500 hover:text-slate-800"
                                                }`}
                                            >
                                                <Icon size={14} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "advanced" && (
                            <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                                <label className={labelClass}>Custom CSS</label>
                                <textarea
                                    rows={9}
                                    value={localCss}
                                    onChange={(e) => updateCss(e.target.value)}
                                    placeholder={"border-radius: 12px;\nopacity: 0.95;"}
                                    spellCheck={false}
                                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-emerald-300 outline-none focus:border-orange-500"
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                            <RotateCcw size={12} />
                            {resetButtonLabel}
                        </button>

                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
                            <CheckCircle2 size={12} className="text-emerald-500" />
                            Auto-save
                        </span>
                    </div>
                </>
            )}
        </aside>
    );
}