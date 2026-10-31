const mongoose = require('mongoose');

const BlockSchema = new mongoose.Schema({
  blockId: { type: String, required: true },
  type: { 
    type: String, 
    required: true, 
    uppercase: true,
    // Supports standard components + any dynamically added custom section type (e.g. FAQ, BANNER, CTA, GALLERY)
  },
  order: { type: Number, required: true },
  props: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { _id: false });

const PageSchema = new mongoose.Schema({
  pageId: { type: String, required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, default: '/' },
  seo: {
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' }
  },
  blocks: [BlockSchema]
}, { _id: false });

const SiteSchema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, unique: true, index: true },
  published: { type: Boolean, default: false, index: true },
  version: { type: Number, default: 1 },
  pages: [PageSchema]
}, { timestamps: true });

module.exports = mongoose.model('Site', SiteSchema);