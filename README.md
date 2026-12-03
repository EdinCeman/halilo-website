# Halilo Catering

Bilingual (EN / SI) single-page catering site. **Nuxt 4** + **Nuxt UI**, content managed in **Contentful**, deployed on **Vercel**.

## How content works

The site has two layers of content:

1. **Bundled fallback** — [`shared/siteContent.ts`](shared/siteContent.ts) holds the full EN + SI content in code. The site **always** renders from this, even with no Contentful connection, so it can never go blank.
2. **Contentful override** — on each request the server route [`/api/content`](server/api/content.get.ts) pulls everything from Contentful (cached ~5 min) and layers it on top of the fallback. Editors change text and menus in Contentful; the site picks it up without a code change.

`shared/contentfulModel.ts` is the single source of truth for the content model and is shared by the reader and the two scripts, so they never drift.

### Content model (Contentful)

| Type | Kind | Holds |
| --- | --- | --- |
| `generalCopy` | singleton | nav, CTAs, footer, misc labels |
| `sectionCopy` | singleton | section kickers / titles / bodies |
| `formCopy` | singleton | order-form labels, thank-you text, service options |
| `service` | collection | the three service cards |
| `step` | collection | "How it works" steps |
| `event` | collection | occasions covered |
| `testimonial` | collection | reference quotes |
| `menu` | collection | the menu cards (courses, tags, …) |

Every text field is localized (`en-US` default + `sl`).

## One-time Contentful setup

1. Create a **free Contentful space**. Set the default locale to **English (United States) / `en-US`**.
2. **Content management token** (write — used only by the scripts, never deployed):
   Settings → API keys → *Content management tokens* → **Generate personal token**.
   > **Important:** after generating it, click **"Authorize access"** on the token row and
   > authorize it for your organization. New personal tokens have no org access until you do
   > this — otherwise the API returns `OrganizationAccessGrantRequired` (401).
3. **Content Delivery API key** (read — used by the deployed app):
   Settings → API keys → **Add API key**. This gives you the **Space ID** and a **Content Delivery API access token**.
4. Copy env and fill it in:
   ```bash
   cp .env.example .env
   ```
   ```
   CONTENTFUL_SPACE_ID=...
   CONTENTFUL_ENVIRONMENT=master
   CONTENTFUL_DELIVERY_TOKEN=...        # Content Delivery API token
   CONTENTFUL_MANAGEMENT_TOKEN=...      # Personal (management) token
   ```
5. Create the content model and import the current content:
   ```bash
   pnpm cf:setup    # creates the sl locale + all content types
   pnpm cf:apikey   # ensures a Delivery API key exists, writes its token into .env
   pnpm cf:seed     # imports shared/siteContent.ts into Contentful (both locales)
   ```
   All three are idempotent — safe to re-run. (`cf:apikey` only needs `CONTENTFUL_SPACE_ID`
   + `CONTENTFUL_MANAGEMENT_TOKEN`; it fills in the delivery token for you.)

## Development

```bash
pnpm install
pnpm dev
```

The site works with or without the Contentful env vars (without them it uses the bundled content).

## Deploy (Vercel)

Import the repo in Vercel (framework preset: **Nuxt**). Add the environment variables in the Vercel project settings:

- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_ENVIRONMENT` (`master`)
- `CONTENTFUL_DELIVERY_TOKEN`

Do **not** add `CONTENTFUL_MANAGEMENT_TOKEN` to Vercel — it's only for the local setup/seed scripts.

## Inquiry form

The order form opens the visitor's mail client (`mailto:`) addressed to `catering@halilo.si`, pre-filled with the enquiry. No server-side email is required.
