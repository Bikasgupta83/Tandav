const Site = require('../models/Site');

exports.getProducts = async (req, res) => {
  try {
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let productBlock = null;
    for (const page of site.pages) {
      const found = page.blocks.find(b => b.type === 'PRODUCTS' || b.type === 'FEATURES');
      if (found) {
        productBlock = found;
        break;
      }
    }

    res.json({ products: productBlock ? productBlock.props : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateProducts = async (req, res) => {
  try {
    const { title, subtitle, items } = req.body;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    let updated = false;
    for (const page of site.pages) {
      const block = page.blocks.find(b => b.type === 'PRODUCTS' || b.type === 'FEATURES');
      if (block) {
        block.props = {
          ...block.props,
          ...(title !== undefined && { title }),
          ...(subtitle !== undefined && { subtitle }),
          ...(items !== undefined && { items })
        };
        updated = true;
        break;
      }
    }

    if (!updated) {
      site.pages[0].blocks.push({
        blockId: `blk-products-${Date.now()}`,
        type: 'PRODUCTS',
        order: site.pages[0].blocks.length + 1,
        props: { title: title || 'Our Products & Services', subtitle: subtitle || '', items: items || [] }
      });
    }

    site.version += 1;
    await site.save();
    res.json({ message: 'Products component updated successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};