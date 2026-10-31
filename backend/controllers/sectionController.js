const Site = require('../models/Site');

exports.addNewSection = async (req, res) => {
  try {
    const { type, props, positionIndex } = req.body;
    if (!type) {
      return res.status(400).json({ error: 'Section block type is required' });
    }

    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    const activePage = site.pages[0];
    const blocks = [...activePage.blocks];

    const newBlock = {
      blockId: `blk-custom-${Date.now()}`,
      type: type.toUpperCase(),
      order: positionIndex !== undefined ? positionIndex : blocks.length + 1,
      props: props || {
        title: `New ${type} Section`,
        content: 'Customize this section in your studio inspector.'
      }
    };

    if (positionIndex !== undefined && positionIndex >= 0 && positionIndex <= blocks.length) {
      blocks.splice(positionIndex, 0, newBlock);
    } else {
      blocks.push(newBlock);
    }

    activePage.blocks = blocks.map((b, idx) => ({ ...b, order: idx + 1 }));
    site.version += 1;
    await site.save();

    res.status(201).json({
      message: `Successfully added new ${type} section`,
      blockId: newBlock.blockId,
      pages: site.pages
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeSection = async (req, res) => {
  try {
    const { blockId } = req.params;
    const site = await Site.findOne({ tenantId: req.user.tenantId });
    if (!site) return res.status(404).json({ error: 'Site AST not found' });

    const activePage = site.pages[0];
    const initialLen = activePage.blocks.length;
    activePage.blocks = activePage.blocks.filter(b => b.blockId !== blockId);

    if (activePage.blocks.length === initialLen) {
      return res.status(404).json({ error: 'Block not found on page' });
    }

    activePage.blocks = activePage.blocks.map((b, idx) => ({ ...b, order: idx + 1 }));
    site.version += 1;
    await site.save();

    res.json({ message: 'Section removed successfully', pages: site.pages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};