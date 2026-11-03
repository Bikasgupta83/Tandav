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

**Website Manager**
- View website settings.
- Edit pages and sections.
- Update banners and website content.
- Manage navigation.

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
