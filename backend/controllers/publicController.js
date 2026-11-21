// controllers/publicController.js


const StoreConfig = require("../models/StoreConfig");
const { validateSlug } = require("../utils/sanitize");

const PUBLIC_FIELDS = [
    "storeName",
    "slug",
    "navbar",
    "hero",
    "products",
    "about",
    "testimonials",
    "footer",
    "theme",
    "seo",
    "sectionsOrder",
    "customSections",
    "updatedAt",
];

// ======================================
// GET PUBLIC STORE
// GET /api/public/:slug
// ======================================
const getPublicStore = async (req, res) => {
    try {
        const slug = String(req.params.slug || "").toLowerCase();

        if (validateSlug(slug)) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        // Find the store by slug first.
        // This allows us to distinguish suspended stores
        // from stores that simply do not exist.
        const store = await StoreConfig.findOne({ slug });

        if (!store) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        // Check suspension before publication status.
        // Older records without a status are treated as active.
        if (store.status === "suspended") {
            res.setHeader("Cache-Control", "no-store");

            return res.status(403).json({
                success: false,
                code: "STORE_SUSPENDED",
                message: "This store is temporarily unavailable.",
            });
        }

        // Only published stores are publicly accessible.
        if (store.published !== true) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        // Return only approved public fields.
        const raw = store.toObject();
        const data = {};

        for (const key of PUBLIC_FIELDS) {
            if (raw[key] !== undefined) {
                data[key] = raw[key];
            }
        }

        // Avoid serving stale storefront data after suspension.
        res.setHeader("Cache-Control", "no-store");

        return res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        console.error("Public store error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to load store",
        });
    }
};

module.exports = { getPublicStore };
