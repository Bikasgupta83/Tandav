// backend/utils/storeValidation.js
const { z } = require("zod");

// THIS MUST MATCH YOUR FRONTEND COMPONENT_LIBRARY.JS 'type' FIELDS
const ALLOWED_COMPONENT_TYPES = [
  "heading", "paragraph", "button", "image", "video", "divider", "spacer",
  "section", "container", "grid", "flex_row",
  "navbar", "hero_banner", "hero_split", "hero_video",
  "product_grid", "product_card", "about_block", "feature_grid", "gallery",
  "testimonials_grid", "faq_accordion", "footer"
];

const sectionOrderItemSchema = z.object({
  id: z.string().min(1, "Section ID is required"),
  label: z.string().min(1, "Section label is required"),
  type: z.enum(ALLOWED_COMPONENT_TYPES, {
    errorMap: () => ({ message: `Invalid component type. Must be one of: ${ALLOWED_COMPONENT_TYPES.join(', ')}` })
  })
});

// Schema for updating store configuration
const updateStoreConfigSchema = z.object({
  storeName: z.string().max(80).optional(),
  slug: z.string().max(80).optional(),
  published: z.boolean().optional(),
  
  // STRICTLY validate sectionsOrder
  sectionsOrder: z.array(sectionOrderItemSchema).optional(),
  
  // STRICTLY validate customSections: keys are strings, values MUST have a valid type
  customSections: z.record(
    z.string(),
    z.object({
      type: z.enum(ALLOWED_COMPONENT_TYPES),
      data: z.any().optional() // Allow flexible data, but the 'type' is locked down
    })
  ).optional(),

  // Allow other known top-level keys to pass through to Mongoose
  navbar: z.any().optional(),
  hero: z.any().optional(),
  products: z.any().optional(),
  about: z.any().optional(),
  testimonials: z.any().optional(),
  footer: z.any().optional(),
  theme: z.any().optional(),
  seo: z.any().optional(),
}).passthrough(); // Allows other fields but validates the ones we defined

module.exports = { updateStoreConfigSchema };