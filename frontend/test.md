/* 

Frontend file structures


/src
|
|______ components
|       |__ RequireAuth.jsx
|
|_______Editor
|        |__ TemplateEditor.jsx
|        |__ AboutPanel.jsx
|        |__ CustomSectionPanel.jsx
|        |__ customSectionsConfig.js
|        |__ FooterPanel.jsx
|        |__ heroConfig.js
|        |__ HeroPanel.jsx
|        |__ modals.jsx
|        |__ navbarConfig.js
|        |__ NavbarPanel.jsx
|        |__ panelControls.jsx
|        |__ ProductsPanel.jsx
|        |__ sectionsConfig.js
|        |__ SettingsPanel.jsx
|        |__ siteConfig.js
|        |__ starterTemplates.js
|        |__ storeConfig.js
|        |__ ThemePanel.jsx
|
|_______ pages
|         |__ Dashboard.jsx
|         |__ GoogleCallback.jsx
|         |__ LandingPage.jsx
|         |__ Login.jsx
|         |__ NotFound.jsx
|         |__ PublicStore.jsx
|         |__ Signup.jsx
|
|
|_______Templates
|         |_ StoreFront.jsx
|         |
|         |_ Common_Templates
|            |_____ Hero
|            |     |_ Banner.jsx
|            |     |_ Centered.jsx
|            |     |_ Split.jsx
|            |     |_ Gradient.jsx
|            |     |_ Video.jsx
|            |     |_ ProductShowCase.jsx
|            |     |_ Portfolio.jsx
|            |     |_ Ecommerce.jsx
|            |     |_ HeroSection.jsx
|            |     |_ Gradient.jsx
|            |     |_ HeroShell.jsx
|            |     |_ Slider.jsx
|            | 
|            |_____ Custom
|            |       |_ Cta.jsx
|            |       |_ Faq.jsx
|            |       |_ Features.jsx
|            |       |_ Gallery.jsx
|            |       |_ Pricing.jsx
|            |       |_ TextBlock.jsx
|            |
|            |_____ Navbar.jsx
|            |_____ Products.jsx
|            |_____ About.jsx
|            |_____ CustomSection.jsx
|            |_____ Footer.jsx
|            |_____ Testimonials.jsx
|  
|_______ utils
|          |_ api.js
|          |_ theme.js
|          |_ useHistoryState.js
|
|_______ App.jsx
|_______ main.jsx

*/


Have to add this below files


src/
│
├── components/
│   ├── RequireAuth.jsx
│   │
│   └── BusinessDashboard/
│       ├── DashboardLayout.jsx
│       ├── Sidebar.jsx
│       ├── Header.jsx
│       ├── StatCard.jsx
│       ├── RecentActivity.jsx
│       ├── TeamMemberCard.jsx
│       ├── DashboardChart.jsx
│       └── ConfirmModal.jsx
│
├── Editor/
│   ├── TemplateEditor.jsx
│   ├── AboutPanel.jsx
│   ├── CustomSectionPanel.jsx
│   ├── customSectionsConfig.js
│   ├── FooterPanel.jsx
│   ├── heroConfig.js
│   ├── HeroPanel.jsx
│   ├── modals.jsx
│   ├── navbarConfig.js
│   ├── NavbarPanel.jsx
│   ├── panelControls.jsx
│   ├── ProductsPanel.jsx
│   ├── sectionsConfig.js
│   ├── SettingsPanel.jsx
│   ├── siteConfig.js
│   ├── starterTemplates.js
│   ├── storeConfig.js
│   └── ThemePanel.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   │
│   ├── BusinessDashboard/
│   │   ├── Overview.jsx
│   │   │
│   │   ├── Website/
│   │   │   ├── WebsiteOverview.jsx
│   │   │   ├── ManagePages.jsx
│   │   │   ├── NavigationMenu.jsx
│   │   │   ├── DomainSettings.jsx
│   │   │   └── SEOSettings.jsx
│   │   │
│   │   ├── Products/
│   │   │   ├── Products.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   ├── EditProduct.jsx
│   │   │   └── Categories.jsx
│   │   │
│   │   ├── Orders/
│   │   │   ├── Orders.jsx
│   │   │   ├── OrderDetails.jsx
│   │   │   └── Refunds.jsx
│   │   │
│   │   ├── Customers/
│   │   │   ├── Customers.jsx
│   │   │   └── CustomerDetails.jsx
│   │   │
│   │   ├── Marketing/
│   │   │   ├── Promotions.jsx
│   │   │   ├── Coupons.jsx
│   │   │   └── Campaigns.jsx
│   │   │
│   │   ├── TeamManagement/
│   │   │   ├── TeamMembers.jsx
│   │   │   ├── InviteEmployee.jsx
│   │   │   ├── EditEmployee.jsx
│   │   │   ├── RolesPermissions.jsx
│   │   │   └── ActivityLogs.jsx
│   │   │
│   │   ├── Analytics/
│   │   │   ├── Analytics.jsx
│   │   │   ├── SalesReports.jsx
│   │   │   └── RevenueReports.jsx
│   │   │
│   │   └── Settings/
│   │       ├── BusinessProfile.jsx
│   │       ├── AccountSettings.jsx
│   │       ├── PaymentSettings.jsx
│   │       ├── ShippingSettings.jsx
│   │       ├── NotificationSettings.jsx
│   │       └── BillingPlans.jsx
│   │
│   ├── GoogleCallback.jsx
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── PublicStore.jsx
│   └── Signup.jsx
│
├── Templates/
│   ├── StoreFront.jsx
│   │
│   └── Common_Templates/
│       ├── Hero/
│       │   ├── Banner.jsx
│       │   ├── Centered.jsx
│       │   ├── Split.jsx
│       │   ├── Gradient.jsx
│       │   ├── Video.jsx
│       │   ├── ProductShowCase.jsx
│       │   ├── Portfolio.jsx
│       │   ├── Ecommerce.jsx
│       │   ├── HeroSection.jsx
│       │   ├── HeroShell.jsx
│       │   └── Slider.jsx
│       │
│       ├── Custom/
│       │   ├── Cta.jsx
│       │   ├── Faq.jsx
│       │   ├── Features.jsx
│       │   ├── Gallery.jsx
│       │   ├── Pricing.jsx
│       │   └── TextBlock.jsx
│       │
│       ├── Navbar.jsx
│       ├── Products.jsx
│       ├── About.jsx
│       ├── CustomSection.jsx
│       ├── Footer.jsx
│       └── Testimonials.jsx
│
├── utils/
│   ├── api.js
│   ├── theme.js
│   ├── useHistoryState.js
│   ├── permissions.js
│   └── dashboardNavigation.js
│
├── App.jsx
└── main.jsx




