# Aung Myint Mo Private High School — Frontend

A responsive, enquiry-focused school website built with React and Vite. The first version prioritises clear information architecture, family enquiries, accessibility, and an honest separation between verified school information and content that still needs confirmation.

## Current frontend

- Responsive marketing site with mobile navigation.
- School overview, proposed learning approach, admissions steps and FAQ accordion.
- Admissions enquiry form with client-side validation and status handling.
- Optional form endpoint integration through \`VITE_SCHOOL_ENQUIRY_ENDPOINT\`.
- No browser persistence for enquiry data.
- Accessible navigation, semantic sections, visible focus states and reduced-motion support.

## Run locally

Requires Node.js 22.12 or newer.

\`\`\`sh
npm install
npm run dev
\`\`\`

Create and preview a production build:

\`\`\`sh
npm run build
npm run preview
\`\`\`

## Enquiry endpoint

Copy \`.env.example\` to \`.env.local\` and configure a secure, public HTTPS endpoint that accepts the enquiry JSON payload:

\`\`\`env
VITE_SCHOOL_ENQUIRY_ENDPOINT=
\`\`\`

The frontend does not contain API keys or private credentials. The endpoint must validate, rate-limit, protect against spam, and route enquiries to an authorised school mailbox. Until an endpoint is configured, the form prepares copyable text and clearly tells the visitor that nothing was sent or stored.

## Owner verification required before public launch

No authoritative school address, phone number, official email, grade/level list, curriculum, admission dates, fee schedule, staff information or approved photos were supplied with this build. The copy in this first version is proposed website language, not a representation that the school has approved these statements. Confirm and replace content in \`src/content.js\` and \`src/App.jsx\` before launch.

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
