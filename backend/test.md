/*
Backend file structures


backend/
├── config/
│   └── db.js                 # MongoDB connection setup (Mongoose)
├── controllers/
│   └── configController.js   # Business logic for fetching and auto-saving template configs
├── middleware/
│   └── authMiddleware.js     # JWT verification middleware for user/tenant authentication
├── models/
│   └── StoreConfig.js        # Mongoose schema for Navbar, Hero, and Products configuration
├── routes/
│   └── configRoutes.js       # Express routes for template configuration endpoints
├── .env                      # Environment variables (PORT, MONGO_URI, JWT_SECRET)
├── .env.example              # Sample environment template
├── .gitignore                # Files/folders to ignore (node_modules, .env)
├── package.json              # Project dependencies and scripts
└── server.js                 # Application entry point and server initialization

*/


