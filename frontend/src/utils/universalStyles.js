// src/utils/universalStyles.js

export const UNIVERSAL_STYLE_PROPS = [
    ["color", "color"],
    ["backgroundColor", "background-color"],
    ["fontSize", "font-size"],
    ["fontWeight", "font-weight"],
    ["borderRadius", "border-radius"],
    ["textTransform", "text-transform"],
    ["opacity", "opacity"],
];

export function getPathValue(source, path) {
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

export function cleanText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
}

export function cleanUrl(url) {
    return String(url || "").trim().split("?")[0].toLowerCase();
}

export function sanitizeCssValue(raw) {
    if (raw === undefined || raw === null) return "";
    const val = String(raw).trim();
    if (!val || /expression\s*\(|javascript:/i.test(val)) return "";
    return val;
}

export function findSectionConfigByKey(config, sectionKey) {
    if (!config || !sectionKey) return null;
    if (
        Object.prototype.hasOwnProperty.call(config, sectionKey) &&
        config[sectionKey] &&
        typeof config[sectionKey] === "object"
    ) {
        return config[sectionKey];
    }
    if (config.custom && Object.prototype.hasOwnProperty.call(config.custom, sectionKey)) {
        return config.custom[sectionKey];
    }
    if (config.pages && Object.prototype.hasOwnProperty.call(config.pages, sectionKey)) {
        return config.pages[sectionKey];
    }
    return null;
}

export function collectAllSectionKeys(config) {
    const keys = new Set([
        ...(Array.isArray(config?.sections) ? config.sections.map((s) => s?.id).filter(Boolean) : []),
        ...(config?.custom && typeof config.custom === "object" ? Object.keys(config.custom) : []),
        ...(config?.pages && typeof config.pages === "object" ? Object.keys(config.pages) : []),
    ]);

    Object.keys(config || {}).forEach((k) => {
        if (
            config[k] &&
            typeof config[k] === "object" &&
            !Array.isArray(config[k]) &&
            k !== "theme" &&
            k !== "custom" &&
            k !== "pages"
        ) {
            keys.add(k);
        }
    });

    return Array.from(keys);
}

export function resolveUniversalStyleTargets(sectionEl, sectionData, fieldPath, fallbackVal) {
    if (!sectionEl) return [];

    const matched = [];
    const seen = new Set();

    const addNode = (node) => {
        if (!node || seen.has(node)) return;
        seen.add(node);
        matched.push(node);
    };

    if (fieldPath) {
        const directFieldEl =
            sectionEl.querySelector(`[data-field="${CSS.escape(fieldPath)}"]`) ||
            sectionEl.querySelector(
                `[data-field="${CSS.escape(`${sectionEl.dataset.section || ""}.${fieldPath}`)}"]`
            );

        if (directFieldEl) {
            const tag = directFieldEl.tagName.toLowerCase();
            if (
                ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "a", "button", "img", "svg", "li"].includes(
                    tag
                )
            ) {
                addNode(directFieldEl);
            } else {
                const inner = directFieldEl.querySelector(
                    "h1, h2, h3, h4, h5, h6, p, span, a, button, img, svg, li"
                );
                addNode(inner || directFieldEl);
            }
        }
    }

    const candidateText =
        fallbackVal !== undefined && fallbackVal !== null && String(fallbackVal).trim() !== ""
            ? cleanText(fallbackVal)
            : fieldPath
            ? cleanText(getPathValue(sectionData, fieldPath))
            : "";

    if (candidateText) {
        const needle = candidateText.toLowerCase();
        const nodes = sectionEl.querySelectorAll("h1, h2, h3, h4, p, li, span, button, a, img");
        for (const node of nodes) {
            if (node.tagName.toLowerCase() === "img") {
                const src = cleanUrl(node.getAttribute("src"));
                const target = cleanUrl(needle);
                if (src && target && (src === target || src.includes(target) || target.includes(src))) {
                    addNode(node);
                }
            } else {
                const clone = node.cloneNode(true);
                clone.querySelectorAll?.("svg").forEach((s) => s.remove());
                if (cleanText(clone.textContent).toLowerCase() === needle) {
                    addNode(node);
                }
            }
        }
    }

    return matched;
}

export function applyUniversalStyleToNode(node, styleMap) {
    if (!node || !styleMap || typeof styleMap !== "object") return;
    node.setAttribute("data-el-styled", "true");
    UNIVERSAL_STYLE_PROPS.forEach(([jsProp, cssProp]) => {
        const safeVal = sanitizeCssValue(styleMap[jsProp]);
        if (safeVal) {
            node.style.setProperty(cssProp, safeVal, "important");
        } else {
            node.style.removeProperty(cssProp);
        }
    });
}

export function clearUniversalStyles(root) {
    if (!root) return;
    root.querySelectorAll("[data-universal-selected]").forEach((el) =>
        el.removeAttribute("data-universal-selected")
    );
    root.querySelectorAll("[data-el-styled]").forEach((el) => {
        el.removeAttribute("data-el-styled");
        UNIVERSAL_STYLE_PROPS.forEach(([, cssProp]) => el.style.removeProperty(cssProp));
    });
}