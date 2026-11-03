// routes/configRoutes.js

const express = require("express");
const {
  getAllStores,
  getConfig,
  createStore,
  updateConfig,
  deleteStore,
  duplicateStore,
  publishStore,
} = require("../controllers/configController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(verifyToken); // every store route needs a logged-in user

router.get("/all", getAllStores); // list (add ?summary=1 for the dashboard)
router.get("/", getConfig); // one store: ?storeId=
router.post("/create", createStore); // new store (optionally from a starter template)
router.put("/", updateConfig); // auto-save: ?storeId=

router.delete("/:id", deleteStore);
router.post("/:id/duplicate", duplicateStore);
router.patch("/:id/publish", publishStore);

module.exports = router;
