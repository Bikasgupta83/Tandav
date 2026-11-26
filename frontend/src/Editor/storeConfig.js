//Editor/storeConfig.js
//
// Converts between the document stored on the server and the one `config` object the editor works with.
//
//   config = { storeName, navbar, hero, products, about, testimonials, footer, theme, seo,
//              sections: [{ id, label, type? }],   <- order of every section on the page
//              custom:   { [id]: { type, ... } } } <- settings of user-added sections

import { mergeNavbar } from "./navbarConfig";
import { mergeHero } from "./heroConfig";
import {
  mergeProducts,
  mergeAbout,
  mergeTestimonials,
  mergeFooter,
} from "./sectionsConfig";
import { mergeCustomSection } from "./customSectionsConfig";
import { mergeSeo } from "./siteConfig";
import { mergeTheme } from "../utils/theme";

export const CORE_SECTIONS = [
  { id: "navbar", label: "Navbar" },
  { id: "hero", label: "Hero" },
  { id: "products", label: "Products" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Reviews" },
  { id: "footer", label: "Footer" },
];
export const CORE_IDS = new Set(CORE_SECTIONS.map((s) => s.id));

// keeps core sections, keeps custom sections that really have settings, appends anything missing
export function normalizeSections(saved, custom = {}) {
  const out = [];
  const seen = new Set();

  for (const item of Array.isArray(saved) ? saved : []) {
    if (!item || typeof item.id !== "string" || seen.has(item.id)) continue;
    if (CORE_IDS.has(item.id)) {
      out.push({
        id: item.id,
        label: item.label || CORE_SECTIONS.find((s) => s.id === item.id).label,
      });
      seen.add(item.id);
    } else if (custom && custom[item.id]) {
      out.push({
        id: item.id,
        label: item.label || item.id,
        type: custom[item.id].type,
      });
      seen.add(item.id);
    }
  }

  if (out.length === 0) return CORE_SECTIONS.map((s) => ({ ...s }));
  for (const core of CORE_SECTIONS) {
    if (!seen.has(core.id)) out.push({ ...core });
  }
  return out;
}

function normalizeElementItem(el) {
  if (!el || typeof el !== "object") return el;
  return {
    ...el,
    content: typeof el.content === "string" ? el.content : "",
    alt: typeof el.alt === "string" ? el.alt : "",
  };
}

function withSectionElements(section) {
  if (!section || typeof section !== "object") return section;
  return {
    ...section,
    elements: Array.isArray(section.elements)
      ? section.elements.map(normalizeElementItem)
      : [],
  };
}

function serializeSection(section) {
  if (!section || typeof section !== "object") return section;
  return {
    ...section,
    elements: Array.isArray(section.elements)
      ? section.elements.map(normalizeElementItem)
      : [],
  };
}

export function configFromDoc(doc = {}) {
  const rawCustom =
    doc.customSections && typeof doc.customSections === "object"
      ? doc.customSections
      : {};
  const sections = normalizeSections(doc.sectionsOrder, rawCustom);

  const custom = {};
  for (const s of sections) {
    if (!CORE_IDS.has(s.id)) {
      custom[s.id] = withSectionElements(
        mergeCustomSection(rawCustom[s.id]) || {},
      );
    }
  }

  return {
    storeName: doc.storeName || "My Store",
    navbar: withSectionElements(mergeNavbar(doc.navbar) || {}),
    hero: withSectionElements(mergeHero(doc.hero) || {}),
    products: withSectionElements(mergeProducts(doc.products) || {}),
    about: withSectionElements(mergeAbout(doc.about) || {}),
    testimonials: withSectionElements(mergeTestimonials(doc.testimonials) || {}),
    footer: withSectionElements(mergeFooter(doc.footer) || {}),
    theme: mergeTheme(doc.theme),
    seo: mergeSeo(doc.seo),
    sections,
    custom,
    elements: Array.isArray(doc.elements)
      ? doc.elements.map(normalizeElementItem)
      : [],
  };
}

// what we send to the server (auto-save) -Mayuri
export function configToPayload(config) {
  const customSections = {};
  if (config.custom && typeof config.custom === "object") {
    for (const [id, sec] of Object.entries(config.custom)) {
      customSections[id] = serializeSection(sec);
    }
  }

  return {
    storeName: config.storeName,
    navbar: serializeSection(config.navbar),
    hero: serializeSection(config.hero),
    products: serializeSection(config.products),
    about: serializeSection(config.about),
    testimonials: serializeSection(config.testimonials),
    footer: serializeSection(config.footer),
    theme: config.theme,
    seo: config.seo,
    sectionsOrder: config.sections,
    customSections,
    elements: Array.isArray(config.elements)
      ? config.elements.map(normalizeElementItem)
      : [],
  };
}