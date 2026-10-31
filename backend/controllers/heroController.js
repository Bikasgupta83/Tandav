const Site = require('../models/Site');

exports.getHero = async (req, res) => {
  try {
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let heroBlock = null;
    for (const page of site.pages) {
      const found = page.blocks.find(b => b.type === 'HERO');
      if (found) {
        heroBlock = found;
        break;
      }
    }

    res.json({ hero: heroBlock ? heroBlock.props : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateHero = async (req, res) => {
  try {
    const { headline, subheadline, backgroundType, bgImageUrl, bgVideoUrl, primaryBtnText, primaryBtnLink, overlayOpacity } = req.body;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let updated = false;
    for (const page of site.pages) {
      const block = page.blocks.find(b => b.type === 'HERO');
      if (block) {
        block.props = {
          ...block.props,
          ...(headline !== undefined && { headline }),
          ...(subheadline !== undefined && { subheadline }),
          ...(backgroundType !== undefined && { backgroundType }),
          ...(bgImageUrl !== undefined && { bgImageUrl }),
          ...(bgVideoUrl !== undefined && { bgVideoUrl }),
          ...(primaryBtnText !== undefined && { primaryBtnText }),
          ...(primaryBtnLink !== undefined && { primaryBtnLink }),
          ...(overlayOpacity !== undefined && { overlayOpacity })
        };
        updated = true;
        break;
      }
    }

    if (!updated) {
      site.pages[0].blocks.push({
        blockId: `blk-hero-${Date.now()}`,
        type: 'HERO',
        order: site.pages[0].blocks.length + 1,
        props: { headline, subheadline, backgroundType, bgImageUrl, bgVideoUrl, primaryBtnText, primaryBtnLink, overlayOpacity }
      });
    }

    site.version += 1;
    await site.save();
    res.json({ message: 'Hero component updated successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};