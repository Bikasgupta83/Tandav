# Tandav - multi-tenant storefront builder

Users sign up, build their own storefront in a visual editor, and publish it at `/s/<their-address>`.
Every user only ever sees and edits their own stores.

```
backend/    Node + Express + MongoDB (Mongoose) API
frontend/   React + Vite + Tailwind CSS v4 (editor, dashboard, public storefront)
```

## Run it

**1. Backend** (needs a MongoDB database, e.g. a free Atlas cluster)

```bash
cd backend
npm install
cp .env.example .env        # then fill in MONGO_URI and JWT_SECRET
npm run dev                 # http://localhost:5000
npm test                    # 20 API checks, no database needed
```

Generate a JWT secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

**2. Frontend**

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

Only if your API is not on `http://localhost:5000`: copy `frontend/.env.example` to `.env` and set `VITE_API_URL`.

## What you can do

| Area | Features |
|---|---|
| Accounts | Sign up / log in (JWT), protected pages, rate-limited auth |
| Dashboard `/dashboard` | List stores, create from a starter template, duplicate, delete, open live site |
| Editor `/editor/:id` | Live preview (mobile / tablet / laptop), click a section in the preview to edit it, drag to reorder, hide sections, undo / redo (Ctrl+Z / Ctrl+Y), auto-save, Ctrl+S |
| Sections | Navbar, Hero (9 layouts), Products, About, Reviews, Footer + add-your-own: Call to action, FAQ, Features, Image gallery, Pricing, Text block |
| Theme | Brand color (10 palettes), font, page background - applied everywhere at once |
| Media | Upload images (PNG/JPG/GIF/WebP, 5 MB) or paste a URL; "My uploads" library |
| Publishing | Choose an address, publish / unpublish, copy link; public page `/s/<address>` with SEO title, description, icon and share image |

### Every element is editable

All text, links, buttons, images, lists and options of every section are controlled from the sidebar.
Hero layouts also have **height**, **text alignment**, **background image** and **overlay strength**.

## Project map

```
frontend/src
  Editor/
    TemplateEditor.jsx      the builder screen (sidebar + preview + top bar)
    *Panel.jsx              one sidebar panel per section (Hero, Navbar, Products, ...)
    panelControls.jsx       <SchemaForm>: renders inputs from a list of field definitions
    heroConfig.js, sectionsConfig.js, navbarConfig.js, customSectionsConfig.js, siteConfig.js
                            defaults + field definitions  <- the single source of truth
    storeConfig.js          converts between the saved document and the editor's `config`
    starterTemplates.js     "start from a template" choices
  Templates/
    Storefront.jsx          renders a whole page from `config` (editor preview AND public site)
    Common_Templates/       Navbar, Hero/*, Products, About, Testimonials, Footer, Custom/*
    shared/                 SmartLink (safe links), section styles, icons
  pages/                    Login, Signup, Dashboard, PublicStore, NotFound
  utils/                    api.js, theme.js, useHistoryState.js

backend
  app.js / server.js        Express app / start-up (env checks, MongoDB, listen)
  models/StoreConfig.js     one document per storefront (section settings stored as JSON)
  controllers/              auth, config (stores), public, upload
  utils/sanitize.js         cleans everything the editor sends before it is stored
  tests/                    `npm test`
```

## Make a new element editable (3 steps)

1. Read the new prop in the template component, e.g. `function Banner({ promoText }) { ... }`.
2. Give it a default in the section's config (`HERO_BASE`, `PRODUCTS_DEFAULTS`, ...).
3. Describe the input in the matching field list (`HERO_FIELDS`, `PRODUCTS_FIELDS`, ...).
   `<SchemaForm>` draws the input, the live preview updates, and saving works with **no backend change**
   because section settings are stored as free-form JSON (and sanitised by `backend/utils/sanitize.js`).

Field types: `text`, `url`, `textarea`, `select`, `number`, `range`, `toggle`, `swatches`, `image`, `list`.

## Security notes

- **Rotate your credentials.** The `.env` and `.env.example` in the zip you shared contained real database
  and mail passwords. Change the MongoDB password, the JWT secret and the Gmail app password, and never commit `.env`.
  The new `.env.example` only has placeholders.
- Stores are always queried with the logged-in user's id, so tenants are isolated.
- Everything saved is sanitised: Mongo operator keys are stripped, sizes are capped, `javascript:` links are removed,
  and links are checked again when rendered. Uploads are verified by file signature (SVG is not accepted).
- The old plain-text `storePassword` field was removed.
- Uploaded files live in `backend/uploads` (git-ignored). On hosts with a temporary disk (Heroku, some containers) use a
  persistent volume or move uploads to S3 / Cloudinary.
- In production set `CLIENT_URL` (allowed website origin), `PUBLIC_URL` (this API's public address) and `TRUST_PROXY=1`
  when behind a proxy.

## Good to know

- The storefront has no customer accounts or checkout yet: the navbar's Login / Sign-up buttons and product buttons are
  ordinary links you set in the editor (for example a WhatsApp or payment link).
- Published stores update automatically as you edit (the public page reads the same saved document).


___


# Config of Dashboard Page and RBAC

# Tandav – Business Owner / Admin Dashboard

## 1. Overview

The Business Owner / Admin Dashboard is the management panel provided to every business that creates a website using Tandav.

When a user registers on Tandav and creates their first business website, that user automatically becomes the **Business Owner / Admin** of that website.

The owner can manage the website, products, orders, customers, employees, content, and business settings without directly accessing the database or writing code.

### Main Objectives

- Provide a centralized business management dashboard.
- Allow business owners to manage their websites.
- Allow owners to invite and manage employees.
- Provide role-based access control (RBAC).
- Protect business data from unauthorized access.
- Support multiple businesses under the Tandav platform.

---

## 2. User Registration and Ownership Assignment

### Automatic Owner Assignment

Whenever a new user registers on Tandav:

1. Create a user account.
2. When the user creates a business website, create its StoreConfig.
3. Automatically assign the creator as the owner of that store.
4. Grant the owner all permissions for that store.
5. Redirect the user to the Business Owner / Admin Dashboard.

**Example:**

| Field | Value |
|---|---|
| User Name | Bikas Gupta |
| Email | bikas@example.com |
| Store Name | ABC Fashion |
| Store ID | Generated MongoDB ObjectId |
| Account Role | Business Owner |
| Store Status | Active |

The account creator should not need to request owner permissions manually.

---

## 3. Dashboard Layout

### A. Sidebar Navigation

The sidebar provides access to all business management modules.

#### 1. Overview
- Dashboard Home
- Business Performance
- Sales Overview
- Website Analytics

#### 2. Website Management
- Website Overview
- Edit Website
- Manage Pages
- Navigation Menu
- Website Sections
- Themes and Appearance
- SEO Settings
- Domain Management
- Website Publish / Unpublish

#### 3. Products & Inventory
- All Products
- Add New Product
- Product Categories
- Inventory Management
- Stock Management

#### 4. Orders
- All Orders
- Pending Orders
- Processing Orders
- Completed Orders
- Cancelled Orders
- Refund Management

#### 5. Customers
- Customer List
- Customer Details
- Customer Orders
- Customer Enquiries

#### 6. Marketing
- Discount Coupons
- Promotions
- Campaign Management
- SEO Management

#### 7. Team Management
- All Employees
- Invite Employee
- Employee Roles
- Permissions Management
- Employee Activity Logs

#### 8. Reports
- Sales Reports
- Revenue Reports
- Order Reports
- Product Performance
- Customer Reports

#### 9. Settings
- Business Profile
- Store Information
- Account Settings
- Payment Settings
- Shipping Settings
- Notification Settings
- Subscription and Billing

---

## 4. Business Owner / Admin Permissions

The Business Owner has complete control over their own business website.

| Module | Owner Access |
|---|---|
| Dashboard | Full Access |
| Website Editor | Full Access |
| Pages | Full Access |
| Products | Full Access |
| Orders | Full Access |
| Customers | Full Access |
| Marketing | Full Access |
| Team Management | Full Access |
| Reports | Full Access |
| Business Settings | Full Access |
| Subscription | Full Access |

The owner can invite employees and assign restricted permissions.

---

## 5. Team Management

Team Management allows the business owner to invite employees who will help manage the website.

### Employee Management Features

- Invite employees through email.
- Assign predefined roles.
- Customize employee permissions.
- Activate or deactivate employee accounts.
- Remove employees from a business.
- Reset or revoke employee access.
- View employee activity history.

### Employee Roles

| Role | Responsibilities |
|---|---|
| Owner | Complete control of the business |
| Admin | Manage most business operations and employees |
| Manager | Manage assigned business operations |
| Employee | Perform assigned tasks |
| Viewer | View permitted information without editing |

### Suggested Department Permissions

___
**Website Manager**
- View website settings.
- Edit pages and sections.
- Update banners and website content.
- Manage navigation.
- ## Website Actions

The Website page provides three actions to manage each website: **Edit**, **Delete**, and **More Actions (...)**.

### 1. Edit Button
- Opens the selected website in the **Template Editor**.
- Allows users to customize website sections such as Navbar, Hero, Products, Footer, images, colors, and content.
- Saves the updated website configuration to the backend.
- Users can publish their changes to the live website.

### 2. Delete Button
- Allows users to permanently delete a website from their dashboard.
- Displays a confirmation popup before deletion.
- On confirmation, sends a DELETE request to the backend.
- Removes the deleted website from the dashboard.
- The backend must verify website ownership before deletion.

### 3. Three-Dot Menu (...)
Provides additional website-management options without overcrowding the Actions column.

- **Preview Website:** Preview the website before publishing.
- **Visit Live Website:** Open the published website.
- **Duplicate Website:** Create a copy of the existing website.
- **Manage Domain:** Connect or manage a custom domain.
- **Website Settings:** Configure website-specific settings.
- **Archive Website:** Hide a website without permanently deleting it.

  ___

**Product Manager**
- Add products.
- Update product details.
- Manage categories.
- Update inventory.

**Order Manager**
- View orders.
- Update order status.
- Manage order processing.

**Marketing Manager**
- Manage promotions.
- Create discount coupons.
- Update SEO information.
- Manage marketing campaigns.

**Customer Support**
- View customer information.
- View customer orders.
- Handle customer enquiries.

**Accountant**
- View sales reports.
- View revenue.
- Access invoices and billing information.

---

## 6. Role-Based Access Control (RBAC)

Tandav must implement permission-based authorization on the backend.

Example permission identifiers:

```js
const permissions = [
    "dashboard.view",
    "website.view",
    "website.edit",
    "pages.create",
    "pages.edit",
    "products.view",
    "products.create",
    "products.edit",
    "products.delete",
    "orders.view",
    "orders.update",
    "customers.view",
    "marketing.manage",
    "team.view",
    "team.invite",
    "team.manage",
    "reports.view",
    "settings.manage"
];
```

The backend must verify:
1. Is the user authenticated?
2. Does the user belong to this store?
3. Is the employee account active?
4. Does the user have the required permission?
5. Is the requested resource owned by the same store?

Never rely only on hiding frontend buttons to enforce permissions.

---

## 7. MongoDB Database Structure

Recommended collections:

### Users

Stores owner and employee login information.

```js
{
    _id: ObjectId,
    name: "Bikas Gupta",
    email: "bikas@example.com",
    password: "hashed_password",
    createdAt: Date
}
```

### StoreMembers

Connects users with individual business websites.

```js
{
    _id: ObjectId,
    storeId: ObjectId,
    userId: ObjectId,
    role: "owner",
    permissions: [],
    status: "active",
    invitedBy: null,
    joinedAt: Date
}
```

### Roles

Stores role definitions for a business.

```js
{
    _id: ObjectId,
    storeId: ObjectId,
    name: "Product Manager",
    permissions: [
        "products.view",
        "products.create",
        "products.edit"
    ]
}
```

### ActivityLogs

Tracks important employee and owner actions.

```js
{
    _id: ObjectId,
    storeId: ObjectId,
    userId: ObjectId,
    action: "PRODUCT_CREATED",
    description: "New product added",
    createdAt: Date
}
```

Store membership and role data must be validated against the authenticated user on every protected request.

---

## 8. Subscription-Based Employee Limits

Tandav can provide employee account limits depending on the subscription plan.

Example plan structure (final limits can be configured by Tandav Super Admin):

| Plan | Employee Accounts |
|---|---:|
| Starter | 1 |
| Basic | 3 |
| Professional | 10 |
| Business | 25 |
| Enterprise | Custom |

The business owner should be able to upgrade their plan to add more employee accounts.

---

## 9. Security Requirements

- Hash passwords using a secure password hashing algorithm.
- Use JWT or secure session-based authentication.
- Enforce store-level data isolation.
- Enforce backend role and permission checks.
- Never provide direct MongoDB access to ordinary employees.
- Validate employee invitations.
- Allow owners to revoke employee access.
- Maintain activity logs for sensitive operations.
- Protect sensitive account and payment settings.
- Prevent employees from accessing another company's data by modifying IDs in API requests.

---

## 10. Relationship Between Tandav Panels

Tandav contains three major access levels:

### Level 1 – Tandav Super Admin Panel
Managed by the Tandav platform team.

Responsibilities:
- Manage registered businesses.
- Manage subscriptions and payments.
- Manage templates.
- Monitor platform usage.
- Manage platform-level settings.

### Level 2 – Business Owner / Admin Dashboard
Managed by the person who creates the business website.

Responsibilities:
- Manage the business website.
- Manage products, orders and customers.
- Invite and manage employees.
- Manage business subscriptions and settings.

### Level 3 – Business Employees
Invited by the Business Owner.

Responsibilities:
- Perform assigned business operations.
- Access only permitted modules.
- Manage assigned tasks.
- Cannot access Tandav Super Admin features.

---

## 11. Final Workflow

```text
Tandav Registration
        |
        v
Create Business Website
        |
        v
Automatically Assign Owner Role
        |
        v
Business Owner Dashboard
        |
        v
Manage Website and Business
        |
        v
Invite Employees
        |
        v
Assign Roles and Permissions
        |
        v
Employees Login to Their Accounts
        |
        v
Access Only Authorized Modules
```

## 12. Development Priority

Recommended implementation order:

1. Business Owner automatic role assignment.
2. Business Admin Dashboard UI.
3. StoreMembers MongoDB model.
4. Employee invitation system.
5. Employee login and authentication.
6. Role-based access control.
7. Permission management.
8. Activity logs.
9. Subscription-based employee limits.
10. Security testing and tenant isolation.

**Important:** Every business must have at least one owner. The owner should not be removable while the business has no replacement owner.




___
# Dashboard structure file need to add into old file structure 
___


# Tandav – Frontend Project Structure

## 1. Project Overview

Tandav is a SaaS website builder that allows businesses to create, customize, and manage their own websites using ready-made templates.

The frontend is built using React.js and provides three major interfaces:

1. **Public Website** – Landing page, login, signup and published business websites.
2. **Business Owner / Admin Dashboard** – Allows business owners and their employees to manage their websites and business operations.
3. **Website Template Editor** – Allows users to customize website templates, sections, themes, navigation and content.

---

## 2. Complete Frontend File Structure

```text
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
│   ├── GoogleCallback.jsx
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── PublicStore.jsx
│   ├── Signup.jsx
│   │
│   └── BusinessDashboard/
│       ├── Overview.jsx
│       │
│       ├── Website/
│       │   ├── WebsiteOverview.jsx
│       │   ├── ManagePages.jsx
│       │   ├── NavigationMenu.jsx
│       │   ├── DomainSettings.jsx
│       │   └── SEOSettings.jsx
│       │
│       ├── Products/
│       │   ├── Products.jsx
│       │   ├── AddProduct.jsx
│       │   ├── EditProduct.jsx
│       │   └── Categories.jsx
│       │
│       ├── Orders/
│       │   ├── Orders.jsx
│       │   ├── OrderDetails.jsx
│       │   └── Refunds.jsx
│       │
│       ├── Customers/
│       │   ├── Customers.jsx
│       │   └── CustomerDetails.jsx
│       │
│       ├── Marketing/
│       │   ├── Promotions.jsx
│       │   ├── Coupons.jsx
│       │   └── Campaigns.jsx
│       │
│       ├── TeamManagement/
│       │   ├── TeamMembers.jsx
│       │   ├── InviteEmployee.jsx
│       │   ├── EditEmployee.jsx
│       │   ├── RolesPermissions.jsx
│       │   └── ActivityLogs.jsx
│       │
│       ├── Analytics/
│       │   ├── Analytics.jsx
│       │   ├── SalesReports.jsx
│       │   └── RevenueReports.jsx
│       │
│       └── Settings/
│           ├── BusinessProfile.jsx
│           ├── AccountSettings.jsx
│           ├── PaymentSettings.jsx
│           ├── ShippingSettings.jsx
│           ├── NotificationSettings.jsx
│           └── BillingPlans.jsx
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
```

---

## 3. Folder and File Responsibilities

### A. components/

Contains reusable React components used throughout the application.

#### RequireAuth.jsx
- Protects routes that require authentication.
- Checks whether a user has a valid login session.
- Redirects unauthenticated users to the login page.

#### BusinessDashboard/

Contains reusable components for the Business Owner / Admin Dashboard.

| File | Responsibility |
|---|---|
| DashboardLayout.jsx | Main dashboard layout with sidebar, header and content |
| Sidebar.jsx | Dashboard navigation menu |
| Header.jsx | Top navigation, search, notifications and user profile |
| StatCard.jsx | Displays sales, orders, customers and other statistics |
| RecentActivity.jsx | Displays recent business activities |
| TeamMemberCard.jsx | Displays employee information |
| DashboardChart.jsx | Displays business performance charts |
| ConfirmModal.jsx | Reusable confirmation popup |

---

### B. Editor/

Contains all components responsible for editing website templates.

| File | Responsibility |
|---|---|
| TemplateEditor.jsx | Main website editor |
| AboutPanel.jsx | Edit About section |
| CustomSectionPanel.jsx | Configure custom website sections |
| customSectionsConfig.js | Custom section configuration |
| FooterPanel.jsx | Edit footer information |
| heroConfig.js | Hero section configuration |
| HeroPanel.jsx | Customize hero sections |
| modals.jsx | Editor modal components |
| navbarConfig.js | Navbar configuration |
| NavbarPanel.jsx | Customize navigation |
| panelControls.jsx | Reusable editor controls |
| ProductsPanel.jsx | Manage product section appearance |
| sectionsConfig.js | Available section configuration |
| SettingsPanel.jsx | General editor settings |
| siteConfig.js | Website configuration |
| starterTemplates.js | Default template definitions |
| storeConfig.js | Store configuration and state |
| ThemePanel.jsx | Customize website themes |

---

### C. pages/

Contains the main application pages.

#### Main Pages

| File | Responsibility |
|---|---|
| Dashboard.jsx | Entry point for the Business Dashboard |
| GoogleCallback.jsx | Completes Google authentication |
| LandingPage.jsx | Public Tandav homepage |
| Login.jsx | User login |
| Signup.jsx | User registration |
| NotFound.jsx | 404 error page |
| PublicStore.jsx | Displays published business websites |

---

## 4. Business Owner / Admin Dashboard

The Business Owner / Admin Dashboard is the management interface provided to users who create business websites using Tandav.

### Automatic Owner Assignment

When a user creates their first business website:

1. A user account is created or authenticated.
2. A new business website is created.
3. The creator is automatically assigned as the Owner.
4. The owner receives full permissions for that business.
5. The owner is redirected to the Business Dashboard.

**Important:** Ownership belongs to a particular business/store, not globally to the user's Tandav account.

### Dashboard Modules

#### 1. Overview
- Dashboard Home
- Business Performance
- Sales Overview
- Website Analytics

#### 2. Website Management

Location: `pages/BusinessDashboard/Website/`

| File | Responsibility |
|---|---|
| WebsiteOverview.jsx | Website status and general information |
| ManagePages.jsx | Create, edit and delete website pages |
| NavigationMenu.jsx | Manage website navigation links |
| DomainSettings.jsx | Manage custom domains and subdomains |
| SEOSettings.jsx | Manage SEO title, description and metadata |

#### 3. Products Management

Location: `pages/BusinessDashboard/Products/`

| File | Responsibility |
|---|---|
| Products.jsx | Display all products |
| AddProduct.jsx | Add new products |
| EditProduct.jsx | Update existing products |
| Categories.jsx | Manage product categories |

#### 4. Orders Management

Location: `pages/BusinessDashboard/Orders/`

| File | Responsibility |
|---|---|
| Orders.jsx | Display all orders |
| OrderDetails.jsx | View individual order information |
| Refunds.jsx | Manage refund requests |

#### 5. Customers Management

Location: `pages/BusinessDashboard/Customers/`

| File | Responsibility |
|---|---|
| Customers.jsx | Display registered customers |
| CustomerDetails.jsx | View individual customer information |

#### 6. Marketing Management

Location: `pages/BusinessDashboard/Marketing/`

| File | Responsibility |
|---|---|
| Promotions.jsx | Manage promotional campaigns |
| Coupons.jsx | Create and manage discount coupons |
| Campaigns.jsx | Manage marketing campaigns |

#### 7. Team Management

Location: `pages/BusinessDashboard/TeamManagement/`

| File | Responsibility |
|---|---|
| TeamMembers.jsx | Display all business employees |
| InviteEmployee.jsx | Invite employees using email |
| EditEmployee.jsx | Update employee details and access |
| RolesPermissions.jsx | Assign roles and customize permissions |
| ActivityLogs.jsx | Track employee and owner activities |

#### 8. Analytics

Location: `pages/BusinessDashboard/Analytics/`

| File | Responsibility |
|---|---|
| Analytics.jsx | Business analytics overview |
| SalesReports.jsx | Sales performance reports |
| RevenueReports.jsx | Revenue and financial reports |

#### 9. Business Settings

Location: `pages/BusinessDashboard/Settings/`

| File | Responsibility |
|---|---|
| BusinessProfile.jsx | Business name, email and contact details |
| AccountSettings.jsx | Account and security settings |
| PaymentSettings.jsx | Payment gateway configuration |
| ShippingSettings.jsx | Shipping and delivery configuration |
| NotificationSettings.jsx | Notification preferences |
| BillingPlans.jsx | Subscription and billing management |

---

### D. Templates/

Contains reusable website template components.

#### StoreFront.jsx
- Main rendering component for a published website.
- Combines navbar, hero, products, about, testimonials and footer.
- Loads website configuration dynamically.

#### Common_Templates/

Contains reusable sections that can be used across different business templates.

**Hero/**

Different hero section layouts:
- Banner
- Centered
- Split
- Gradient
- Video
- Product Showcase
- Portfolio
- Ecommerce
- Slider

**Custom/**

Reusable custom website sections:
- Call to Action
- FAQ
- Features
- Gallery
- Pricing
- Text Block

**Other Components**
- Navbar.jsx
- Products.jsx
- About.jsx
- CustomSection.jsx
- Footer.jsx
- Testimonials.jsx

---

### E. utils/

Contains reusable utility functions and application logic.

| File | Responsibility |
|---|---|
| api.js | API requests and authentication session handling |
| theme.js | Website theme utilities |
| useHistoryState.js | State management with history support |
| permissions.js | Frontend role and permission checking |
| dashboardNavigation.js | Dashboard sidebar navigation configuration |

---

## 5. Dashboard Navigation Structure

The Business Owner / Admin Dashboard should provide the following navigation:

```text
Business Dashboard
│
├── Overview
│
├── Website Management
│   ├── Website Overview
│   ├── Edit Website
│   ├── Manage Pages
│   ├── Navigation Menu
│   ├── Domain Settings
│   └── SEO Settings
│
├── Products
│   ├── All Products
│   ├── Add Product
│   └── Categories
│
├── Orders
│   ├── All Orders
│   ├── Pending Orders
│   ├── Completed Orders
│   └── Refunds
│
├── Customers
│
├── Marketing
│   ├── Promotions
│   ├── Coupons
│   └── Campaigns
│
├── Analytics
│   ├── Sales Reports
│   └── Revenue Reports
│
├── Team Management
│   ├── Team Members
│   ├── Invite Employee
│   ├── Roles & Permissions
│   └── Activity Logs
│
└── Settings
    ├── Business Profile
    ├── Account Settings
    ├── Payment Settings
    ├── Shipping Settings
    ├── Notifications
    └── Billing & Plans
```

---

## 6. Employee Roles and Permissions

The business owner can invite employees and assign access based on their responsibilities.

| Role | Access |
|---|---|
| Owner | Full control over the business |
| Admin | Manage most business operations and permitted employees |
| Manager | Manage assigned business modules |
| Employee | Perform assigned tasks |
| Viewer | View permitted information without editing |

### Example Employee Permissions

| Permission | Owner | Admin | Manager | Employee | Viewer |
|---|---|---|---|---|---|
| View Dashboard | Yes | Yes | Yes | Yes | Yes |
| Edit Website | Yes | Yes | Optional | No | No |
| Manage Products | Yes | Yes | Yes | Assigned | View |
| Manage Orders | Yes | Yes | Yes | Assigned | View |
| Manage Customers | Yes | Yes | Yes | Assigned | View |
| Invite Employees | Yes | Restricted | No | No | No |
| Manage Billing | Yes | No | No | No | No |
| Business Settings | Yes | Restricted | No | No | No |

Permissions must be checked by the backend on every protected operation. Hiding buttons in React is not sufficient security.

---

## 7. Utility Configuration

### permissions.js

Stores or checks the permissions available to the authenticated user.

Example:

```js
export const hasPermission = (userPermissions, permission) => {
    return userPermissions?.includes(permission) || false;
};
```

### dashboardNavigation.js

Stores sidebar navigation configuration for the Business Dashboard.

It can be used to:
- Display navigation items.
- Group related modules.
- Hide unauthorized navigation items.
- Support role-based navigation.

---

## 8. Main Dashboard Routing

`Dashboard.jsx` will be the main entry point for the Business Owner / Admin Dashboard.

Recommended routing structure:

```text
/dashboard
/dashboard/website
/dashboard/website/pages
/dashboard/website/domain
/dashboard/products
/dashboard/products/add
/dashboard/orders
/dashboard/orders/:orderId
/dashboard/customers
/dashboard/marketing
/dashboard/analytics
/dashboard/team
/dashboard/team/invite
/dashboard/team/roles
/dashboard/settings
/dashboard/settings/billing
```

All business dashboard routes must be protected by authentication and backend authorization.

---

## 9. Relationship Between Tandav Interfaces

Tandav has three different access levels:

### Level 1: Tandav Super Admin Panel

Managed by the Tandav platform team.

Responsibilities:
- Manage registered businesses.
- Manage website templates.
- Manage subscriptions and payments.
- Monitor platform activity.
- Manage platform settings.

### Level 2: Business Owner / Admin Dashboard

Managed by the person who creates a business website.

Responsibilities:
- Manage their website.
- Manage products and orders.
- Manage customers.
- Invite employees.
- Assign employee permissions.
- Manage business settings and subscriptions.

### Level 3: Business Employees

Invited by the Business Owner.

Responsibilities:
- Perform assigned business operations.
- Manage authorized modules.
- Access only permitted business data.

---

## 10. Development Priority

Recommended implementation order:

| Phase | Module | Priority |
|---|---|---|
| 1 | Dashboard Layout and UI | High |
| 2 | Overview and Statistics | High |
| 3 | Website Management | High |
| 4 | Products Management | High |
| 5 | Orders Management | High |
| 6 | Customers Management | Medium |
| 7 | Team Management | High |
| 8 | Roles and Permissions | High |
| 9 | Analytics and Reports | Medium |
| 10 | Business Settings | Medium |
| 11 | Subscription and Billing | Medium |
| 12 | Security and Tenant Isolation Testing | High |

---

## 11. Important Architecture Rules

1. Every business website must have an owner.
2. The user who creates a business website is automatically assigned as its owner.
3. A user can potentially manage multiple businesses.
4. Employees must be connected to a specific business using store membership.
5. Employees must never receive direct MongoDB access.
6. Every API request must validate the user's store membership.
7. Every protected operation must verify the required permission.
8. One business must never access another business's private data.
9. Only authorized users can invite or remove employees.
10. A business must always retain at least one owner.

---

## 12. Final Architecture Workflow

```text
User Registration
       |
       v
Create Business Website
       |
       v
Assign Business Owner Role
       |
       v
Business Owner Dashboard
       |
       ├── Manage Website
       ├── Manage Products
       ├── Manage Orders
       ├── Manage Customers
       ├── View Analytics
       ├── Manage Settings
       |
       v
Team Management
       |
       v
Invite Employees
       |
       v
Assign Roles and Permissions
       |
       v
Employee Login
```




___

# BusinessDashboard Connectivity

```text
DashboardLayout.jsx
│
├── Sidebar.jsx
│
├── Header.jsx
│
└── Outlet
    ├── Overview.jsx
    ├── WebsiteOverview.jsx
    ├── Pages.jsx
    ├── Products.jsx
    ├── Orders.jsx
    ├── Customers.jsx
    ├── Marketing.jsx
    ├── TeamManagement.jsx
    ├── Analytics.jsx
    ├── Billing.jsx
    ├── Settings.jsx
    └── Support.jsx
Access Authorized Modules Only
```
