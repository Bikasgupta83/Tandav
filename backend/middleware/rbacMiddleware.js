const StoreMember = require("../models/StoreMember");

// Role-to-default-permissions mapping
const ROLE_PERMISSIONS = {
  owner: [
    "dashboard.view", "website.view", "website.edit", "pages.create", "pages.edit",
    "products.view", "products.create", "products.edit", "products.delete",
    "orders.view", "orders.update", "customers.view", "marketing.manage",
    "team.view", "team.invite", "team.manage", "reports.view", "settings.manage"
  ],
  admin: [
    "dashboard.view", "website.view", "website.edit", "pages.create", "pages.edit",
    "products.view", "products.create", "products.edit", "products.delete",
    "orders.view", "orders.update", "customers.view", "marketing.manage",
    "team.view", "team.invite", "reports.view"
  ],
  manager: [
    "dashboard.view", "website.view", "products.view", "products.create", "products.edit",
    "orders.view", "orders.update", "customers.view", "marketing.manage", "reports.view"
  ],
  employee: [
    "dashboard.view", "products.view", "orders.view"
  ],
  viewer: [
    "dashboard.view", "website.view", "products.view", "orders.view", "customers.view", "reports.view"
  ]
};

const requirePermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      const storeId = req.query.storeId || req.body.storeId || req.headers["x-store-id"];
      
      if (!storeId) {
        return res.status(400).json({ success: false, message: "Store ID is required for authorization" });
      }

      // Check if user is a member of this store
      const membership = await StoreMember.findOne({
        storeId,
        userId: req.user.id,
        status: "active"
      });

      if (!membership) {
        return res.status(403).json({ success: false, message: "Access denied: You do not belong to this store or your account is inactive." });
      }

      // Owners bypass fine-grained checks
      if (membership.role === "owner") {
        req.membership = membership;
        return next();
      }

      // Compile permissions (Role defaults + custom assigned permissions)
      const allowedPermissions = new Set([
        ...(ROLE_PERMISSIONS[membership.role] || []),
        ...(membership.permissions || [])
      ]);

      if (requiredPermission && !allowedPermissions.has(requiredPermission)) {
        return res.status(403).json({ success: false, message: `Access denied: Missing required permission (${requiredPermission}).` });
      }

      req.membership = membership;
      next();
    } catch (error) {
      console.error("RBAC Middleware error:", error);
      return res.status(500).json({ success: false, message: "Authorization verification failed" });
    }
  };
};

module.exports = { requirePermission, ROLE_PERMISSIONS };