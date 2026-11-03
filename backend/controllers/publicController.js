// controllers/publicController.js
//
// Public (no login) read-only access to PUBLISHED stores only.

const StoreConfig = require("../models/StoreConfig");
const { validateSlug } = require("../utils/sanitize");

// Only these fields ever leave the server on the public endpoint (never userId, email, etc.)
const PUBLIC_FIELDS = [
  "storeName", "slug", "navbar", "hero", "products", "about", "testimonials", "footer",
  "theme", "seo", "sectionsOrder", "customSections", "updatedAt",
];

const getPublicStore = async (req, res) => {
  try {
    const slug = String(req.params.slug || "").toLowerCase();
    if (validateSlug(slug) && slug.length < 3) {
      return res.status(404).json({ success: false, message: "Store not found" });
    }

    const store = await StoreConfig.findOne({ slug, published: true }).select(PUBLIC_FIELDS.join(" "));
    if (!store) return res.status(404).json({ success: false, message: "Store not found" });

    const raw = store.toObject();
    const data = {};
    for (const key of PUBLIC_FIELDS) if (raw[key] !== undefined) data[key] = raw[key];

    res.setHeader("Cache-Control", "public, max-age=30");
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Public store error:", error);
    return res.status(500).json({ success: false, message: "Failed to load store" });
  }
};

module.exports = { getPublicStore };
