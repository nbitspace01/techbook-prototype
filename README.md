# Masters of Practice: UI prototype

A clickable front-end prototype of the Masters of Practice platform. It uses sample data only: there is no backend or database, and nothing you type is saved.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Screens

**Public site**
- `/`: home (hero, pillars, programmes, Practice Outlook, the way in, FAQ)
- `/programmes`, `/programmes/[slug]`: all programmes, and one programme
- `/masters`, `/masters/[handle]`: the Masters, and one Master's Showcase page
- `/enrol/[slug]`: apply and enrol
- `/login`, `/register`: log in (choose "I'm a Master" to open the Studio) and sign up

**Mentor Studio** (`/studio`): for the Master
- Offerings: Dialogues, Calendar, Onboarding, Masterclasses, Live Sessions, Programmes (with editor), Showcase
- Practice: Fellows, Agreements, Privileges, Enrolments, Transactions
- Membership: Billing, Plans, Tax Statements · Concierge Mail · Vault · Settings
- Top bar: Circle (community) and Correspondence (messages)

**My Journey** (`/journey`): for the Fellow
- Circle, Programmes (with lesson player), Live Sessions, Transactions, Profile

## Names used in the prototype

| Platform term | Prototype name |
|---|---|
| Creator | Master / Mentor Studio |
| Student | Fellow |
| Course | Programme |
| Live class | Live Session |
| Webinar | Masterclass |
| 1:1 call | Dialogue |
| Storefront | Showcase |
| Contract | Agreement |
| Coupon | Privilege |
| Sales | Enrolments |
| Feed / Community | Circle |
| Messages | Correspondence |
| Billing & Plans | Membership |
| Email automation | Concierge Mail |
| Cloud storage | Vault |

All people, programmes and figures are fictional.
