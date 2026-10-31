const Site = require('../models/Site');

exports.getFooter = async (req, res) => {
  try {
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let footerBlock = null;
    for (const page of site.pages) {
      const found = page.blocks.find(b => b.type === 'FOOTER');
      if (found) {
        footerBlock = found;
        break;
      }
    }

    res.json({ footer: footerBlock ? footerBlock.props : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateFooter = async (req, res) => {
  try {
    const { copyrightText, socialLinks, columns } = req.body;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let updated = false;
    for (const page of site.pages) {
      const block = page.blocks.find(b => b.type === 'FOOTER');
      if (block) {
        block.props = {
          ...block.props,
          ...(copyrightText !== undefined && { copyrightText }),
          ...(socialLinks !== undefined && { socialLinks }),
          ...(columns !== undefined && { columns })
        };
        updated = true;
        break;
      }
    }

    if (!updated) {
      site.pages[0].blocks.push({
        blockId: `blk-footer-${Date.now()}`,
        type: 'FOOTER',
        order: site.pages[0].blocks.length + 1,
        props: { copyrightText, socialLinks, columns }
      });
    }

    site.version += 1;
    await site.save();
    res.json({ message: 'Footer component updated successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};