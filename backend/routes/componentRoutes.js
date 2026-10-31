const express = require('express');
const router = express.Router();
const { protect, verifyRole } = require('../middlewares/authMiddleware');

const heroCtrl = require('../controllers/heroController');
const productCtrl = require('../controllers/productController');
const aboutCtrl = require('../controllers/aboutController');
const reviewsCtrl = require('../controllers/reviewsController');
const footerCtrl = require('../controllers/footerController');
const sectionCtrl = require('../controllers/sectionController');
const Site = require('../models/Site');


router.get('/preview/:id', async (req, res) => {
  try {
    const siteConfig = await Site.findById(req.params.id);
    if (!siteConfig) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json(siteConfig);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});


// Hero Component Routes
router.get('/hero', protect, heroCtrl.getHero);
router.put('/hero', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), heroCtrl.updateHero);

// Products / Services Component Routes
router.get('/products', protect, productCtrl.getProducts);
router.put('/products', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), productCtrl.updateProducts);

// About Component Routes
router.get('/about', protect, aboutCtrl.getAbout);
router.put('/about', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), aboutCtrl.updateAbout);

// Reviews Component Routes
router.get('/reviews', protect, reviewsCtrl.getReviews);
router.put('/reviews', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), reviewsCtrl.updateReviews);

// Footer Component Routes
router.get('/footer', protect, footerCtrl.getFooter);
router.put('/footer', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), footerCtrl.updateFooter);

// + Add New Section / Custom Block Routes
router.post('/sections', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), sectionCtrl.addNewSection);
router.delete('/sections/:blockId', protect, verifyRole('TENANT_ADMIN', 'TENANT_EDITOR'), sectionCtrl.removeSection);

module.exports = router;