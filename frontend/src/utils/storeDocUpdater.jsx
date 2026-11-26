// utils/storeDocUpdater.js

export function setByPath(obj, path, value) {
    if (!path) return obj;
    const keys = String(path).split(".");
    const root = Array.isArray(obj) ? [...obj] : { ...obj };
    let curr = root;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        const nextKey = keys[i + 1];
        const isNextIndex = /^\d+$/.test(nextKey);

        const existing = curr[key];
        const cloned =
            existing !== null && typeof existing === "object"
                ? Array.isArray(existing)
                    ? [...existing]
                    : { ...existing }
                : isNextIndex
                ? []
                : {};

        curr[key] = cloned;
        curr = cloned;
    }

    curr[keys[keys.length - 1]] = value;
    return root;
}

export function applyElementChangeToStore(storeDoc, selectedElement, newValue) {
    if (!storeDoc || !selectedElement?.fieldPath) return storeDoc;
    const sectionKey = selectedElement.sectionKey || "hero";
    const updatedSection = setByPath(storeDoc[sectionKey], selectedElement.fieldPath, newValue);

    return {
        ...storeDoc,
        [sectionKey]: updatedSection,
    };
}