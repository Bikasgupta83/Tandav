// controllers/storefrontController.js
import mongoose from 'mongoose';
import Storefront from '../models/Storefront.js';

// Allowed top-level sections in your schema
const ALLOWED_SECTIONS = new Set([
  'navbar',
  'hero',
  'products',
  'about',
  'testimonials',
  'footer',
  'theme',
  'seo',
  'customSections'
]);

// Prevent prototype pollution and enforce safe dot-paths
const isSafePath = (path) => {
  if (typeof path !== 'string' || !path.trim()) return false;
  const parts = path.split('.');
  return parts.every(
    (part) =>
      part.length > 0 &&
      !part.startsWith('$') &&
      !['__proto__', 'constructor', 'prototype'].includes(part)
  );
};

export const getStorefrontById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid storefront ID' });
    }

    const store = await Storefront.findById(id);
    if (!store) {
      return res.status(404).json({ message: 'Storefront not found' });
    }

    return res.status(200).json(store);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load storefront', error: error.message });
  }
};

export const updateStorefrontField = async (req, res) => {
  try {
    const { id } = req.params;
    const { sectionKey, fieldPath, value } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid storefront ID' });
    }

    if (!ALLOWED_SECTIONS.has(sectionKey) || !isSafePath(fieldPath)) {
      return res.status(400).json({ message: 'Invalid sectionKey or fieldPath' });
    }

    const mongoPath = `${sectionKey}.${fieldPath}`;

    const updatedStore = await Storefront.findByIdAndUpdate(
      id,
      { $set: { [mongoPath]: value, updatedAt: new Date() } },
      { new: true, runValidators: true }
    );

    if (!updatedStore) {
      return res.status(404).json({ message: 'Storefront not found' });
    }

    return res.status(200).json({
      message: 'Updated successfully',
      updatedPath: mongoPath,
      value,
      store: updatedStore
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update field', error: error.message });
  }
};