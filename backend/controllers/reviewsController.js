const Site = require('../models/Site');

exports.getReviews = async (req, res) => {
  try {
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let reviewsBlock = null;
    for (const page of site.pages) {
      const found = page.blocks.find(b => b.type === 'TESTIMONIALS' || b.type === 'REVIEWS');
      if (found) {
        reviewsBlock = found;
        break;
      }
    }

    res.json({ reviews: reviewsBlock ? reviewsBlock.props : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateReviews = async (req, res) => {
  try {
    const { sectionTitle, testimonials } = req.body;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let updated = false;
    for (const page of site.pages) {
      const block = page.blocks.find(b => b.type === 'TESTIMONIALS' || b.type === 'REVIEWS');
      if (block) {
        block.props = {
          ...block.props,
          ...(sectionTitle !== undefined && { sectionTitle }),
          ...(testimonials !== undefined && { testimonials })
        };
        updated = true;
        break;
      }
    }

    if (!updated) {
      site.pages[0].blocks.push({
        blockId: `blk-reviews-${Date.now()}`,
        type: 'TESTIMONIALS',
        order: site.pages[0].blocks.length + 1,
        props: { sectionTitle: sectionTitle || 'Customer Reviews', testimonials: testimonials || [] }
      });
    }

    site.version += 1;
    await site.save();
    res.json({ message: 'Reviews component updated successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};