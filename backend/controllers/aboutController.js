const Site = require('../models/Site');

exports.getAbout = async (req, res) => {
  try {
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let aboutBlock = null;
    for (const page of site.pages) {
      const found = page.blocks.find(b => b.type === 'ABOUT');
      if (found) {
        aboutBlock = found;
        break;
      }
    }

    res.json({ about: aboutBlock ? aboutBlock.props : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAbout = async (req, res) => {
  try {
    const { heading, story, mediaUrl, stats } = req.body;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let updated = false;
    for (const page of site.pages) {
      const block = page.blocks.find(b => b.type === 'ABOUT');
      if (block) {
        block.props = {
          ...block.props,
          ...(heading !== undefined && { heading }),
          ...(story !== undefined && { story }),
          ...(mediaUrl !== undefined && { mediaUrl }),
          ...(stats !== undefined && { stats })
        };
        updated = true;
        break;
      }
    }

    if (!updated) {
      site.pages[0].blocks.push({
        blockId: `blk-about-${Date.now()}`,
        type: 'ABOUT',
        order: site.pages[0].blocks.length + 1,
        props: { heading, story, mediaUrl, stats }
      });
    }

    site.version += 1;
    await site.save();
    res.json({ message: 'About component updated successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};