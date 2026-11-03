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
