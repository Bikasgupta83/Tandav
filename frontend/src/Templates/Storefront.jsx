// src/Templates/Storefront.jsx

import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./Common_Templates/Navbar";
import HeroSection from "./Common_Templates/Hero/HeroSection";
import Products from "./Common_Templates/Products";
import About from "./Common_Templates/About";
import Testimonials from "./Common_Templates/Testimonials";
import Footer from "./Common_Templates/Footer";
import CustomSection from "./Common_Templates/CustomSection";
import { themeStyle, useGoogleFont } from "../utils/theme";
import {
    applyUniversalStyleToNode,
    clearUniversalStyles,
    collectAllSectionKeys,
    findSectionConfigByKey,
    getPathValue,
    resolveUniversalStyleTargets,
} from "../utils/universalStyles";

function normalizeText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
}

function normalizeUrl(url) {
    return String(url || "").trim().split("?")[0].toLowerCase();
}

function findMatchingPath(obj, targetText, targetSrc, prefix = "") {
    if (!obj || typeof obj !== "object") return "";

    if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) {
            const nextPrefix = prefix ? `${prefix}.${i}` : String(i);
            const found = findMatchingPath(obj[i], targetText, targetSrc, nextPrefix);
            if (found) return found;
        }
        return "";
    }

    for (const [key, val] of Object.entries(obj)) {
        if (key === "elementStylesByField" || val === null || val === undefined) continue;
        const currentPath = prefix ? `${prefix}.${key}` : key;

        if (typeof val === "string" || typeof val === "number") {
            const strVal = normalizeText(val);
            if (!strVal) continue;

            if (targetSrc) {
                const nVal = normalizeUrl(strVal);
                const nSrc = normalizeUrl(targetSrc);
                if (nVal && nSrc && (nVal === nSrc || nVal.includes(nSrc) || nSrc.includes(nVal))) {
                    return currentPath;
                }
            }
            if (targetText && strVal.toLowerCase() === targetText.toLowerCase()) {
                return currentPath;
            }
        } else if (typeof val === "object") {
            const found = findMatchingPath(val, targetText, targetSrc, currentPath);
            if (found) return found;
        }
    }

    return "";
}

function findArrayItemIndex(cardEl, arrayItems, fieldsToMatch = ["name", "title", "author", "text"]) {
    if (!cardEl || !Array.isArray(arrayItems) || arrayItems.length === 0) return -1;

    const cardImg = cardEl.querySelector("img");
    const cardSrc = normalizeUrl(cardImg?.getAttribute?.("src") || "");
    if (cardSrc) {
        const imgMatchIdx = arrayItems.findIndex((item) => {
            const itemImg = normalizeUrl(item?.image || item?.img || item?.avatarSrc || "");
            return itemImg && (itemImg === cardSrc || itemImg.includes(cardSrc) || cardSrc.includes(itemImg));
        });
        if (imgMatchIdx >= 0) return imgMatchIdx;
    }

    const cardTexts = Array.from(cardEl.querySelectorAll("h1, h2, h3, h4, p, span, li"))
        .map((el) => normalizeText(el.textContent).toLowerCase())
        .filter(Boolean);

    for (let i = 0; i < arrayItems.length; i++) {
        const item = arrayItems[i];
        if (!item || typeof item !== "object") continue;
        for (const field of fieldsToMatch) {
            const val = normalizeText(item[field] || "").toLowerCase();
            if (val && cardTexts.includes(val)) {
                return i;
            }
        }
    }

    return -1;
}

function findCardPathByContainer(containerEl, sectionData) {
    if (!containerEl || !sectionData) return "";

    const cardImg = containerEl.querySelector("img");
    const cardSrc = cardImg?.getAttribute?.("src") || "";
    if (cardSrc) {
        const imgPath = findMatchingPath(sectionData, "", cardSrc);
        if (imgPath) return imgPath;
    }

    const textEls = Array.from(containerEl.querySelectorAll("h1, h2, h3, h4, p, span, li"));
    for (const el of textEls) {
        const txt = normalizeText(el.textContent);
        if (!txt) continue;
        const found = findMatchingPath(sectionData, txt, "");
        if (found) return found;
    }

    if (Array.isArray(sectionData.tiles)) {
        const idx = findArrayItemIndex(containerEl, sectionData.tiles, ["name", "title", "tag", "price"]);
        if (idx >= 0) return `tiles.${idx}.${"image" in sectionData.tiles[idx] ? "image" : "name"}`;
    }
    if (Array.isArray(sectionData.items)) {
        const idx = findArrayItemIndex(containerEl, sectionData.items, ["name", "title", "author", "quote"]);
        if (idx >= 0) return `items.${idx}.${"image" in sectionData.items[idx] ? "image" : "name"}`;
    }
    if (Array.isArray(sectionData.places)) {
        const idx = findArrayItemIndex(containerEl, sectionData.places, ["title", "name", "tag"]);
        if (idx >= 0) return `places.${idx}.${"image" in sectionData.places[idx] ? "image" : "title"}`;
    }

    return "";
}

function buildElementResult({
    sectionId,
    sectionLabel,
    sectionData,
    fieldPath,
    elementName,
    elementBadge = "",
    isIcon = false,
    label = "",
    fallbackValue = "",
    extra = {},
}) {
    const liveVal = getPathValue(sectionData, fieldPath);
    const resolvedVal = liveVal !== undefined && liveVal !== null ? liveVal : fallbackValue;
    return {
        type: "element",
        id: `${sectionId}.${fieldPath}`,
        sectionKey: sectionId,
        elementType: sectionLabel || sectionId,
        fieldPath,
        elementName,
        elementBadge,
        isIcon,
        label: label || fieldPath,
        value: resolvedVal,
        ...extra,
    };
}

function resolveUniversalElement(rawTarget, sectionId, sectionLabel, sectionData) {
    const sectionEl = rawTarget.closest?.("[data-section]");
    if (!sectionEl) return null;

    const explicitFieldEl = rawTarget.closest?.("[data-field]");
    if (explicitFieldEl && sectionEl.contains(explicitFieldEl)) {
        const fieldPath = explicitFieldEl.getAttribute("data-field") || "";
        if (fieldPath) {
            const tagName = (explicitFieldEl.tagName || "div").toLowerCase();
            const isImgField =
                tagName === "img" ||
                fieldPath.toLowerCase().includes("image") ||
                fieldPath.toLowerCase().includes("img");
            const isBtnField =
                explicitFieldEl.getAttribute("data-element-name") === "button" ||
                ["button", "a"].includes(tagName);
            const elementName =
                explicitFieldEl.getAttribute("data-element-name") ||
                (isImgField ? "img" : isBtnField ? "button" : tagName);
            const elementBadge =
                explicitFieldEl.getAttribute("data-element-badge") ||
                (isBtnField ? "<>" : "");

            const clone = explicitFieldEl.cloneNode(true);
            clone.querySelectorAll?.("svg").forEach((n) => n.remove());
            const fallbackText = isImgField
                ? (explicitFieldEl.getAttribute("src") || "").trim()
                : normalizeText(clone.textContent);

            return buildElementResult({
                sectionId,
                sectionLabel,
                sectionData,
                fieldPath,
                elementName,
                elementBadge,
                isIcon: !isImgField && tagName === "svg",
                label: explicitFieldEl.getAttribute("data-label") || fieldPath,
                fallbackValue: fallbackText,
            });
        }
    }

    const svgEl = rawTarget.closest?.("svg");
    if (svgEl && sectionEl.contains(svgEl)) {
        if (sectionId === "navbar") {
            const logoPath = "logoImg" in (sectionData || {}) ? "logoImg" : "logoName";
            return buildElementResult({
                sectionId,
                sectionLabel: sectionLabel || "Navbar",
                sectionData,
                fieldPath: logoPath,
                elementName: logoPath === "logoImg" ? "img" : "span",
                isIcon: false,
                label: logoPath === "logoImg" ? "Navbar Logo Image" : "Navbar Logo Name",
            });
        }

        const socialLink = svgEl.closest("a");
        if (socialLink && Array.isArray(sectionData?.socials)) {
            const href = (socialLink.getAttribute("href") || "").trim().toLowerCase();
            const aria = (socialLink.getAttribute("aria-label") || "").trim().toLowerCase();
            const titleAttr = (socialLink.getAttribute("title") || "").trim().toLowerCase();
            const allSocialLinks = Array.from(socialLink.parentElement?.querySelectorAll("a") || []);
            const linkPos = allSocialLinks.indexOf(socialLink);

            let socialIdx = sectionData.socials.findIndex((s) => {
                const u = String(s?.url || "").trim().toLowerCase();
                const p = String(s?.platform || "").trim().toLowerCase();
                return (
                    (href && u && (href.includes(u) || u.includes(href))) ||
                    (p && (aria.includes(p) || titleAttr.includes(p) || href.includes(p)))
                );
            });
            if (socialIdx < 0 && linkPos >= 0 && linkPos < sectionData.socials.length) {
                socialIdx = linkPos;
            }

            if (socialIdx >= 0) {
                const sItem = sectionData.socials[socialIdx];
                return buildElementResult({
                    sectionId,
                    sectionLabel,
                    sectionData,
                    fieldPath: `socials.${socialIdx}.url`,
                    elementName: "svg",
                    elementBadge: "✦",
                    isIcon: true,
                    label: `Social (${sItem.platform || "link"})`,
                    fallbackValue: sItem.url || "",
                    extra: {
                        platformPath: `socials.${socialIdx}.platform`,
                        platformValue: sItem.platform || "twitter",
                    },
                });
            }
        }

        const parentBtn = svgEl.closest("button, a");
        if (parentBtn && sectionEl.contains(parentBtn)) {
            const btnClone = parentBtn.cloneNode(true);
            btnClone.querySelectorAll?.("svg").forEach((n) => n.remove());
            const btnText = normalizeText(btnClone.textContent);
            const btnField =
                parentBtn.getAttribute("data-field") ||
                findMatchingPath(sectionData, btnText, "") ||
                "buttonText";

            return buildElementResult({
                sectionId,
                sectionLabel,
                sectionData,
                fieldPath: btnField,
                elementName: "svg",
                elementBadge: "✦",
                isIcon: true,
                label: `${btnText || btnField} Icon`,
                fallbackValue: btnText,
            });
        }

        const cardContainer = svgEl.closest("article, .group.relative");
        if (cardContainer && sectionEl.contains(cardContainer)) {
            const cardPath = findCardPathByContainer(cardContainer, sectionData);
            if (cardPath) {
                return buildElementResult({
                    sectionId,
                    sectionLabel,
                    sectionData,
                    fieldPath: cardPath,
                    elementName: cardPath.endsWith(".image") ? "img" : "h3",
                    isIcon: false,
                    label: cardPath,
                });
            }
        }

        const rect = svgEl.getBoundingClientRect?.();
        if (rect && rect.width >= 40 && rect.height >= 40) {
            const mediaField =
                "productImage" in (sectionData || {})
                    ? "productImage"
                    : "image" in (sectionData || {})
                    ? "image"
                    : "bgImage";
            return buildElementResult({
                sectionId,
                sectionLabel,
                sectionData,
                fieldPath: mediaField,
                elementName: "img",
                isIcon: false,
                label: `${sectionLabel || sectionId} Image`,
            });
        }

        if (sectionId === "hero") {
            const heroIconField =
                "badgeText" in (sectionData || {})
                    ? "badgeText"
                    : "heroIcon" in (sectionData || {})
                    ? "heroIcon"
                    : "icon";
            return buildElementResult({
                sectionId,
                sectionLabel: sectionLabel || "Hero",
                sectionData,
                fieldPath: heroIconField,
                elementName: "svg",
                elementBadge: "✦",
                isIcon: true,
                label: "Hero Accent Icon",
                fallbackValue: "✦",
            });
        }
    }

    const cardEl = rawTarget.closest?.("article, .group.relative");
    const directTextNode = rawTarget.closest?.(
        "[data-field], h1, h2, h3, h4, h5, h6, p, li, button, a, img, span"
    );
    if (
        cardEl &&
        sectionEl.contains(cardEl) &&
        (!directTextNode || !cardEl.contains(directTextNode))
    ) {
        const resolvedCardPath = findCardPathByContainer(cardEl, sectionData);
        if (resolvedCardPath) {
            return buildElementResult({
                sectionId,
                sectionLabel,
                sectionData,
                fieldPath: resolvedCardPath,
                elementName: resolvedCardPath.endsWith(".image") ? "img" : "h3",
                isIcon: false,
                label: resolvedCardPath,
            });
        }
    }

    const candidate = directTextNode || rawTarget;
    if (!candidate || candidate === sectionEl) return null;

    const tagName = (candidate.tagName || "div").toLowerCase();
    const isImg = tagName === "img";
    const targetSrc = isImg ? (candidate.getAttribute("src") || "").trim() : "";

    const clone = candidate.cloneNode(true);
    clone.querySelectorAll?.("svg").forEach((n) => n.remove());
    const targetText = normalizeText(clone.textContent);

    let fieldPath = candidate.getAttribute("data-field") || "";
    if (!fieldPath) {
        fieldPath = findMatchingPath(sectionData, targetText, targetSrc);
    }

    if (!fieldPath) {
        if (sectionId === "navbar" && isImg) fieldPath = "logoImg";
        else if (tagName === "h1" || tagName === "h2") fieldPath = "title";
        else if (isImg) fieldPath = "image";
        else if (tagName === "button" || tagName === "a") fieldPath = "buttonText";
        else return null;
    }

    const elementName =
        candidate.getAttribute("data-element-name") ||
        (["a", "button"].includes(tagName) ? "button" : tagName);
    const elementBadge =
        candidate.getAttribute("data-element-badge") ||
        (["button", "a"].includes(elementName) ? "<>" : "");

    return buildElementResult({
        sectionId,
        sectionLabel,
        sectionData,
        fieldPath,
        elementName,
        elementBadge,
        isIcon: false,
        label: candidate.getAttribute("data-label") || fieldPath,
        fallbackValue: isImg ? targetSrc : targetText,
    });
}

function Frame({
    id,
    label,
    editor,
    active,
    sectionData,
    onSelect,
    onSelectElement,
    className = "",
    children,
}) {
    if (!editor) {
        return (
            <div id={id} className={className}>
                {children}
            </div>
        );
    }

    return (
        <div
            id={`sec-${id}`}
            data-section={id}
            onClick={(e) => {
                if (e.target.closest?.("a[href]")) e.preventDefault();
                onSelect?.(id);

                if (!onSelectElement) return;
                const resolved = resolveUniversalElement(e.target, id, label, sectionData);
                if (resolved) {
                    e.stopPropagation();
                    onSelectElement(resolved);
                }
            }}
            className={`group/section relative scroll-mt-24 ${className} ${
                active
                    ? "outline-2 -outline-offset-2 outline-orange-500"
                    : "hover:outline-2 hover:-outline-offset-2 hover:outline-orange-300"
            }`}
        >
            <span
                className={`pointer-events-none absolute left-2 top-2 z-[60] rounded bg-orange-600 px-2 py-0.5 text-[10px] font-semibold text-white shadow ${
                    active ? "block" : "hidden group-hover/section:block"
                }`}
            >
                {label}
            </span>
            {children}
        </div>
    );
}

const isVisible = (config, id) => {
    switch (id) {
        case "navbar": return true;
        case "hero": return config.hero?.visible !== false;
        case "products": return config.products?.visible !== false;
        case "about": return config.about?.visible !== false;
        case "testimonials": return config.testimonials?.visible !== false;
        case "footer": return config.footer?.visible !== false;
        default: return config.custom?.[id]?.visible !== false;
    }
};

function Storefront({
    config,
    editor = false,
    activeSection = null,
    selectedElement = null,
    onSelectElement,
    onSelectSection,
    isLoggedIn = false,
    user = null,
    onLogout,
}) {
    const [darkMode, setDarkMode] = useState(false);
    const rootRef = useRef(null);
    useGoogleFont(config.theme?.font);

    const { navbar, footer } = config;

    const getSectionData = useCallback(
        (id) => findSectionConfigByKey(config, id) || {},
        [config]
    );

    const applyRealtimeStyles = useCallback(() => {
        const root = rootRef.current;
        if (!root) return;

        clearUniversalStyles(root);

        const sectionKeys = collectAllSectionKeys(config);
        sectionKeys.forEach((secKey) => {
            const secObj = findSectionConfigByKey(config, secKey);
            if (!secObj) return;

            const secEl = root.querySelector(`[data-section="${CSS.escape(secKey)}"]`);
            if (!secEl) return;

            // Bind paths for any element in current layout (Slider, E-Commerce shopping cards, custom blocks)
            secEl
                .querySelectorAll("h1, h2, h3, h4, h5, h6, p, li, span, button, a, img")
                .forEach((node) => {
                    if (node.hasAttribute("data-field")) return;
                    const isImg = node.tagName.toLowerCase() === "img";
                    const src = isImg ? (node.getAttribute("src") || "").trim() : "";
                    const clone = node.cloneNode(true);
                    clone.querySelectorAll?.("svg").forEach((s) => s.remove());
                    const txt = isImg ? "" : normalizeText(clone.textContent);
                    const matchedPath = findMatchingPath(secObj, txt, src);
                    if (matchedPath) {
                        node.setAttribute("data-field", matchedPath);
                    }
                });

            const stylesByField = secObj?.elementStylesByField;
            if (!stylesByField || typeof stylesByField !== "object") return;

            Object.entries(stylesByField).forEach(([fieldPath, st]) => {
                if (!fieldPath || !st || typeof st !== "object") return;
                const liveVal = getPathValue(secObj, fieldPath);
                const targets = resolveUniversalStyleTargets(secEl, secObj, fieldPath, liveVal);
                targets.forEach((target) => applyUniversalStyleToNode(target, st));
            });
        });

        // Scope selection ring strictly to the selected page/section + element
        if (editor && selectedElement?.sectionKey && selectedElement?.fieldPath) {
            const activeSec = root.querySelector(
                `[data-section="${CSS.escape(selectedElement.sectionKey)}"]`
            );
            const activeSecData = findSectionConfigByKey(config, selectedElement.sectionKey);
            const selectedTargets = resolveUniversalStyleTargets(
                activeSec,
                activeSecData,
                selectedElement.fieldPath,
                selectedElement.value
            );
            if (selectedTargets[0]) {
                selectedTargets[0].setAttribute("data-universal-selected", "true");
            }
        }
    }, [config, editor, selectedElement]);

    useEffect(() => {
        applyRealtimeStyles();
        const rafId = requestAnimationFrame(applyRealtimeStyles);

        const root = rootRef.current;
        let observer;
        if (root && typeof MutationObserver !== "undefined") {
            let queued = false;
            observer = new MutationObserver(() => {
                if (queued) return;
                queued = true;
                requestAnimationFrame(() => {
                    queued = false;
                    applyRealtimeStyles();
                });
            });
            observer.observe(root, { childList: true, subtree: true });
        }

        return () => {
            cancelAnimationFrame(rafId);
            observer?.disconnect();
        };
    }, [applyRealtimeStyles]);

    const renderSection = (section) => {
        switch (section.id) {
            case "navbar":
                return (
                    <Navbar
                        {...navbar}
                        announcementText={navbar.enableAnnouncement ? navbar.announcementText : ""}
                        isLoggedIn={isLoggedIn}
                        userName={user?.name || "Store Owner"}
                        userEmail={user?.email || ""}
                        onLogout={onLogout}
                        darkMode={darkMode}
                        onToggleDarkMode={() => setDarkMode((d) => !d)}
                    />
                );
            case "hero":
                return (
                    <HeroSection
                        {...config.hero}
                        selectedElement={selectedElement}
                        onSelectElement={onSelectElement}
                    />
                );
            case "products":
                return <Products {...config.products} />;
            case "about":
                return <About {...config.about} />;
            case "testimonials":
                return <Testimonials {...config.testimonials} />;
            case "footer":
                return (
                    <Footer
                        {...footer}
                        logoName={footer.useNavbarLogo ? navbar.logoName : footer.logoName}
                        logoImg={footer.useNavbarLogo ? navbar.logoImg : footer.logoImg}
                    />
                );
            default: {
                const custom = config.custom?.[section.id];
                return custom ? <CustomSection {...custom} /> : null;
            }
        }
    };

    return (
        <div
            ref={rootRef}
            id="top"
            style={themeStyle(config.theme)}
            className="relative isolate min-h-full"
        >
            {editor && (
                <style>{`
                    [data-section] h1,
                    [data-section] h2,
                    [data-section] h3,
                    [data-section] h4,
                    [data-section] p,
                    [data-section] li,
                    [data-section] span,
                    [data-section] button,
                    [data-section] a,
                    [data-section] img,
                    [data-section] svg,
                    [data-section] article,
                    [data-section] [data-field] {
                        cursor: pointer;
                        transition: outline-color 140ms ease, box-shadow 140ms ease;
                    }
                    [data-section] h1:hover,
                    [data-section] h2:hover,
                    [data-section] h3:hover,
                    [data-section] h4:hover,
                    [data-section] p:hover,
                    [data-section] li:hover,
                    [data-section] button:hover,
                    [data-section] a:hover,
                    [data-section] img:hover,
                    [data-section] svg:hover,
                    [data-section] [data-field]:hover {
                        outline: 1px dashed rgba(249, 115, 22, 0.75);
                        outline-offset: 2px;
                        border-radius: 4px;
                    }
                    [data-universal-selected="true"] {
                        outline: 2px solid #f97316 !important;
                        outline-offset: 2px !important;
                        box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.28) !important;
                        border-radius: 6px !important;
                    }
                `}</style>
            )}

            {config.sections.map((section) => {
                if (!isVisible(config, section.id)) return null;

                const isNavbar = section.id === "navbar";
                const frameClass = isNavbar ? `${navbar.isSticky ? "sticky top-0" : "relative"} z-50` : "";

                return (
                    <Frame
                        key={section.id}
                        id={section.id}
                        label={section.label}
                        editor={editor}
                        active={activeSection === section.id}
                        sectionData={getSectionData(section.id)}
                        onSelect={onSelectSection}
                        onSelectElement={onSelectElement}
                        className={frameClass}
                    >
                        {renderSection(section)}
                    </Frame>
                );
            })}
        </div>
    );
}

export default Storefront;