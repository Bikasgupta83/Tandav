import { useCallback, useEffect, useRef } from "react";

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
        if (val === null || val === undefined) continue;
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

function resolveTarget(rawTarget, sectionEl, config) {
    const sectionKey = sectionEl.getAttribute("data-section-key") || "hero";
    const elementType =
        sectionEl.getAttribute("data-section-label") ||
        sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1);
    const sectionData = config?.[sectionKey] || {};

    // 1. SVG / Icon click (e.g. arrow/download icon next to Get Started / Resume / perks)
    const svgEl = rawTarget.closest?.("svg");
    if (svgEl && sectionEl.contains(svgEl)) {
        const explicitIcon =
            svgEl.getAttribute("data-field") ||
            svgEl.parentElement?.getAttribute?.("data-field");
        const parentBtn = svgEl.closest("button, a");
        const parentBtnField = parentBtn?.getAttribute?.("data-field");

        const fieldPath =
            explicitIcon ||
            (parentBtnField ? `${parentBtnField}Icon` : "icon");

        const liveIcon = getValueByPath(sectionData, fieldPath);
        return {
            type: "element",
            id: `${sectionKey}.${fieldPath}`,
            sectionKey,
            elementType,
            fieldPath,
            elementName: "svg",
            elementBadge: "✦",
            label: svgEl.getAttribute("data-label") || `${parentBtnField || "Element"} Icon`,
            value: liveIcon !== undefined ? liveIcon : "icon",
        };
    }

    // 2. Any content / media / card element
    const candidate =
        rawTarget.closest?.("[data-field], h1, h2, h3, h4, h5, h6, p, li, button, a, img, span") ||
        rawTarget;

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
        if (tagName === "h1" || tagName === "h2") fieldPath = "title";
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

    const liveValue = getValueByPath(sectionData, fieldPath);
    const fallbackValue = isImg ? targetSrc : targetText;

    return {
        type: "element",
        id: `${sectionKey}.${fieldPath}`,
        sectionKey,
        elementType,
        fieldPath,
        elementName,
        elementBadge,
        label: candidate.getAttribute("data-label") || fieldPath,
        value: liveValue !== undefined && liveValue !== null ? liveValue : fallbackValue,
    };
}

export default function UniversalCanvas({
    config,
    selectedElement,
    onSelectElement,
    isEditing = true,
    children,
}) {
    const rootRef = useRef(null);

    const handleCaptureClick = useCallback(
        (e) => {
            if (!isEditing || !onSelectElement) return;

            const sectionEl = e.target?.closest?.("[data-section-key]");
            if (!sectionEl) return;

            const resolved = resolveTarget(e.target, sectionEl, config);
            if (!resolved) return;

            if (e.target?.closest?.("a")) e.preventDefault();
            e.stopPropagation();
            onSelectElement(resolved);
        },
        [isEditing, onSelectElement, config]
    );

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        root.querySelectorAll("[data-universal-selected]").forEach((el) =>
            el.removeAttribute("data-universal-selected")
        );

        if (!isEditing || !selectedElement?.sectionKey || !selectedElement?.fieldPath) return;

        const sectionEl = root.querySelector(
            `[data-section-key="${CSS.escape(selectedElement.sectionKey)}"]`
        );
        if (!sectionEl) return;

        let targetEl = sectionEl.querySelector(
            `[data-field="${CSS.escape(selectedElement.fieldPath)}"]`
        );

        if (!targetEl && selectedElement.elementName === "svg") {
            const baseField = selectedElement.fieldPath.replace(/Icon$/, "");
            const parentEl = sectionEl.querySelector(`[data-field="${CSS.escape(baseField)}"]`);
            targetEl = parentEl?.querySelector("svg") || sectionEl.querySelector("svg");
        }

        if (!targetEl && selectedElement.value) {
            const valStr = normalizeText(selectedElement.value).toLowerCase();
            const nodes = sectionEl.querySelectorAll("h1, h2, h3, h4, p, li, span, button, a, img");
            for (const node of nodes) {
                if (node.tagName.toLowerCase() === "img") {
                    if (normalizeUrl(node.getAttribute("src")).includes(normalizeUrl(valStr))) {
                        targetEl = node;
                        break;
                    }
                } else if (normalizeText(node.textContent).toLowerCase() === valStr) {
                    targetEl = node;
                    break;
                }
            }
        }

        if (targetEl) targetEl.setAttribute("data-universal-selected", "true");
    }, [isEditing, selectedElement, config]);

    return (
        <div ref={rootRef} onClickCapture={handleCaptureClick} className="relative w-full">
            {isEditing && (
                <style>{`
                    [data-section-key] h1,
                    [data-section-key] h2,
                    [data-section-key] h3,
                    [data-section-key] h4,
                    [data-section-key] p,
                    [data-section-key] li,
                    [data-section-key] span,
                    [data-section-key] button,
                    [data-section-key] a,
                    [data-section-key] img,
                    [data-section-key] svg,
                    [data-section-key] [data-field] {
                        cursor: pointer;
                        transition: outline-color 140ms ease, box-shadow 140ms ease;
                    }
                    [data-section-key] h1:hover,
                    [data-section-key] h2:hover,
                    [data-section-key] h3:hover,
                    [data-section-key] p:hover,
                    [data-section-key] button:hover,
                    [data-section-key] a:hover,
                    [data-section-key] img:hover,
                    [data-section-key] svg:hover,
                    [data-section-key] [data-field]:hover {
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
            {children}
        </div>
    );
}