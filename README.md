# Aung Myint Mo Private High School — Frontend

A responsive, enquiry-focused school website built with React and Vite. The first version prioritises clear information architecture, family enquiries, accessibility, and an honest separation between verified school information and content that still needs confirmation.

## Current frontend

- Responsive marketing site with mobile navigation.
- School overview, proposed learning approach, admissions steps and FAQ accordion.
- Admissions enquiry form with client-side validation and status handling.
- Supabase insert-only admissions form integration using `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- No browser persistence for enquiry data.
- Accessible navigation, semantic sections, visible focus states and reduced-motion support.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Enquiry storage (Supabase)

The admissions form writes to the dedicated `school_admissions_enquiries` table when the two environment variables below are configured:

```env
VITE_SUPABASE_URL=https://ekkidlmvckzakpkexqng.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Copy `.env.example` to `.env.local` for local development and add the project's publishable key. The key is designed for browser use. The app must never contain a Supabase secret/service-role key.

Row Level Security is enabled. Public visitors can insert valid admissions enquiries only; they cannot read, update or delete submissions. Authenticated staff access is scoped through `client_site_admins` and the `school` site key. The migration is in `supabase/migrations/` and is shared across the three repositories because they use one dedicated Supabase project.

The site now includes a staff inbox screen with synthetic sample records for preview and a password sign-in flow for the authorised school account. The school owner account has not yet been created or assigned. Live inbox access requires a real Supabase Auth user and a trusted administrator to assign the `school` site key in `client_site_admins`. Email notifications are not configured. A successful response means the enquiry is stored in Supabase; it does not mean the school has been notified. Without the environment variables, the form prepares copyable text and explicitly says nothing was sent or stored.

Before public launch, invite the school's authorised staff account, assign its `school` access, build/test the staff inbox, add bot/spam protection, publish an owner-approved privacy notice and retention policy, and test real submissions. Do not collect unnecessary information about students.

## Owner verification required before public launch

No authoritative school address, phone number, official email, grade/level list, curriculum, admission dates, fee schedule, staff information or approved photos were supplied with this build. The copy in this first version is proposed website language, not a representation that the school has approved these statements. Confirm and replace content in `src/content.js` and `src/App.jsx` before launch.

## Quality checklist

- [x] Responsive desktop and mobile layout.
- [x] Keyboard-operable navigation and FAQ controls.
- [x] Required-field and message validation.
- [x] No local storage of family or student enquiry data.
- [x] Explicit not-connected state when no endpoint is configured.
- [ ] Confirm school identity, approved copy, location and contact channels.
- [ ] Connect the enquiry endpoint and test receipt, failure and spam handling.
- [ ] Test with real school-provided content and approved assets.
- [ ] Run browser checks across current desktop and mobile browsers.


## Demo preview and staff inbox

See [STAFF-ACCESS-AND-DEMO.md](./STAFF-ACCESS-AND-DEMO.md) for the sample-data notice, staff sign-in setup, owner assignment SQL and remaining production prerequisites. The public-facing preview is deliberately marked DEMO PREVIEW ONLY. Do not remove that banner or use its sample business data until the owner approves the replacement information.
