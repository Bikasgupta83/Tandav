// src/Templates/Common_Templates/Hero/HeroShell.jsx
import { useCallback } from "react";
import { heroHeightClass } from "../../shared/sectionStyles";

function getValueByPath(source, path) {
    if (!source || !path) return undefined;
    return String(path)
        .split(".")
        .reduce((acc, key) => {
            if (acc !== null && acc !== undefined && Object.prototype.hasOwnProperty.call(acc, key)) {
                return acc[key];
            }
            return undefined;
        }, source);
}

function normalizeMediaUrl(url) {
    if (!url) return "";
    return String(url).trim().split("?")[0].toLowerCase();
}

function isSameMedia(a, b) {
    const na = normalizeMediaUrl(a);
    const nb = normalizeMediaUrl(b);
    if (!na || !nb) return false;
    return na === nb || na.includes(nb) || nb.includes(na);
}

function findPlaceIndex(articleEl, heroData) {
    if (!articleEl || !Array.isArray(heroData?.places)) return -1;

    // 1. Match by image src inside this <article>
    const imgEl = articleEl.querySelector("img");
    const imgSrc = imgEl?.getAttribute?.("src") || "";
    if (imgSrc) {
        const idxByImg = heroData.places.findIndex((p) => isSameMedia(p?.image, imgSrc));
        if (idxByImg >= 0) return idxByImg;
    }

    // 2. Match by title or tag text inside this <article>
    const articleText = (articleEl.textContent || "").replace(/\s+/g, " ").toLowerCase();
    for (let i = 0; i < heroData.places.length; i++) {
        const p = heroData.places[i];
        const title = String(p?.title || "").trim().toLowerCase();
        const tag = String(p?.tag || "").trim().toLowerCase();
        if (title && articleText.includes(title)) return i;
        if (tag && articleText.includes(tag)) return i;
    }

    // 3. Fallback to index among <article> elements in section
    const sectionRoot = articleEl.closest("section");
    if (sectionRoot) {
        const allArticles = Array.from(sectionRoot.querySelectorAll("article"));
        const idx = allArticles.indexOf(articleEl);
        if (idx >= 0 && idx < heroData.places.length) return idx;
    }

    return -1;
}

function resolveElementPath(el, heroData) {
    if (!el || !el.closest) return "";

    const explicit = el.getAttribute("data-field");
    if (explicit) return explicit;

    const tag = (el.tagName || "").toLowerCase();
    const text = (el.textContent || "").trim();

    // 1. Inside a Slider card (<article>)
    const articleEl = el.closest("article");
    if (articleEl && Array.isArray(heroData?.places)) {
        const idx = findPlaceIndex(articleEl, heroData);
        if (idx >= 0 && heroData.places[idx]) {
            const place = heroData.places[idx];
            if (tag === "img") return `places.${idx}.image`;
            if (text && place.title && String(place.title).trim() === text) {
                return `places.${idx}.title`;
            }
            if (text && place.tag && String(place.tag).trim().toLowerCase() === text.toLowerCase()) {
                return `places.${idx}.tag`;
            }
            if (text && place.description && String(place.description).trim() === text) {
                return `places.${idx}.description`;
            }
            if (tag === "h3" || tag === "h2" || tag === "h4") return `places.${idx}.title`;

            const pTags = Array.from(articleEl.querySelectorAll("p"));
            const pIdx = pTags.indexOf(el);
            if (pIdx === 0) return `places.${idx}.tag`;
            if (pIdx >= 1) return `places.${idx}.description`;
        }
    }

    // 2. Background image or image element
    if (tag === "img") {
        const src = el.getAttribute("src") || "";
        if (heroData?.bgImage && isSameMedia(heroData.bgImage, src)) {
            return "bgImage";
        }
        if (Array.isArray(heroData?.tiles)) {
            const tileIdx = heroData.tiles.findIndex((t) => isSameMedia(t?.image, src));
            if (tileIdx >= 0) return `tiles.${tileIdx}.image`;
        }
    }

    // 3. Inside E-Commerce tiles array
    if (Array.isArray(heroData?.tiles) && heroData.tiles.length > 0 && text) {
        for (let i = 0; i < heroData.tiles.length; i++) {
            const tile = heroData.tiles[i];
            if (tile?.name && String(tile.name).trim() === text) return `tiles.${i}.name`;
            if (tile?.price && String(tile.price).trim() === text) return `tiles.${i}.price`;
            if (tile?.tag && String(tile.tag).trim().toLowerCase() === text.toLowerCase()) {
                return `tiles.${i}.tag`;
            }
        }
    }

    // 4. Top-level Hero fields
    if (heroData && typeof heroData === "object") {
        if (tag === "h1") return "title";
        if (text) {
            if (heroData.eyebrow && String(heroData.eyebrow).trim() === text) return "eyebrow";
            if (heroData.title && String(heroData.title).trim() === text) return "title";
            if (heroData.subtitle && String(heroData.subtitle).trim() === text) return "subtitle";
            if (heroData.buttonText && String(heroData.buttonText).trim() === text) return "buttonText";
            if (
                heroData.secondaryButtonText &&
                String(heroData.secondaryButtonText).trim() === text
            ) {
                return "secondaryButtonText";
            }
            if (
                heroData.tertiaryButtonText &&
                String(heroData.tertiaryButtonText).trim() === text
            ) {
                return "tertiaryButtonText";
            }
            if (heroData.sliderHeading && String(heroData.sliderHeading).trim() === text) {
                return "sliderHeading";
            }
        }
    }

    return "";
}

function HeroShell({
    tone = "light",
    baseClass = "",
    bgImage,
    overlay = 70,
    height = "auto",
    backdrop = null,
    selectedElement = null,
    onSelectElement = null,
    sectionKey = "hero",
    elementType = "Hero",
    heroData = null,
    isEditing = true,
    children,
}) {
    const dark = tone === "dark";
    const strength = Math.min(100, Math.max(0, Number(overlay) || 0)) / 100;
    const veil = dark ? `rgba(0,0,0,${strength})` : `rgba(255,255,255,${strength})`;

    const activeFieldPath =
        selectedElement?.sectionKey === sectionKey
            ? selectedElement?.fieldPath || ""
            : "";

    const handleCanvasClick = useCallback(
        (e) => {
            if (!isEditing || !onSelectElement) return;

            const candidate =
                e.target?.closest?.("[data-field], h1, h2, h3, h4, p, button, a, img, span") ||
                e.target;

            if (!candidate || candidate === e.currentTarget) return;

            const fieldPath = resolveElementPath(candidate, heroData);
            if (!fieldPath) return;

            if (candidate.matches?.("a") || candidate.closest?.("a")) {
                e.preventDefault();
            }

            e.stopPropagation();

            const tagName = (candidate.tagName || "div").toLowerCase();
            const elementName =
                candidate.getAttribute("data-element-name") ||
                (["a", "button"].includes(tagName) ? "button" : tagName);
            const elementBadge =
                candidate.getAttribute("data-element-badge") ||
                (["button", "a"].includes(elementName) ? "<>" : "");

            const liveValue = getValueByPath(heroData, fieldPath);
            const fallbackValue =
                tagName === "img"
                    ? candidate.getAttribute("src") || ""
                    : (candidate.getAttribute("data-value") ?? candidate.textContent ?? "");

            const value =
                liveValue !== undefined && liveValue !== null
                    ? liveValue
                    : fallbackValue;

            onSelectElement({
                type: "element",
                id: `${sectionKey}.${fieldPath}`,
                sectionKey,
                elementType,
                fieldPath,
                elementName,
                elementBadge,
                label: candidate.getAttribute("data-label") || fieldPath,
                value,
            });
        },
        [isEditing, onSelectElement, sectionKey, elementType, heroData]
    );

    const escapedPath = activeFieldPath.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

    return (
        <section
            onClick={handleCanvasClick}
            data-section-key={sectionKey}
            className={`@container relative isolate flex items-center overflow-x-clip ${
                dark ? "text-white" : ""
            } ${baseClass} ${heroHeightClass(height)}`}
        >
            {isEditing && (
                <style>{`
                    section[data-section-key="${sectionKey}"] [data-field],
                    section[data-section-key="${sectionKey}"] article h3,
                    section[data-section-key="${sectionKey}"] article p,
                    section[data-section-key="${sectionKey}"] article img {
                        cursor: pointer;
                        border-radius: 6px;
                        transition: outline-color 140ms ease, box-shadow 140ms ease;
                    }
                    ${
                        escapedPath
                            ? `section[data-section-key="${sectionKey}"] [data-field="${escapedPath}"] {
                                outline: 2px solid #f97316 !important;
                                outline-offset: 2px !important;
                                box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.28) !important;
                            }`
                            : ""
                    }
                `}</style>
            )}

            {backdrop}

            {bgImage ? (
                <>
                    <img
                        src={bgImage}
                        alt=""
                        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <div
                        className="pointer-events-none absolute inset-0 -z-10"
                        style={{ background: veil }}
                    />
                </>
            ) : null}

            <div className="w-full">{children}</div>
        </section>
    );
}

export default HeroShell;