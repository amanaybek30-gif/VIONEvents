# VION Events — Website

A fullstack Next.js website for VION Events, replicating the content and
structure of your existing web app (vionevents.com) as a standalone,
SEO-friendly marketing site with a working contact form.

## Tech stack

- **Next.js 15** (App Router, TypeScript) — frontend + backend in one project
- **Tailwind CSS 4** for styling
- **Nodemailer** for the contact form's email-sending API route

## Pages

| Route          | Purpose                                                    |
|----------------|-------------------------------------------------------------|
| `/`            | Home — hero, services preview, process, featured work       |
| `/about`       | Company story, values, locations                            |
| `/services`    | Full list of services                                        |
| `/events`      | Portfolio of past events                                     |
| `/contact`     | Contact form + reach-us info                                 |
| `/api/contact` | POST endpoint the contact form submits to, sends an email    |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your SMTP details, see below
npm run dev
```

Visit `http://localhost:3000`.

## Setting up the contact form email

The form at `/contact` POSTs to `src/app/api/contact/route.ts`, which sends
an email via SMTP using [Nodemailer](https://nodemailer.com/). Fill in
`.env.local` (copied from `.env.example`):

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-address@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO_EMAIL=hello@vionevents.com
CONTACT_FROM_EMAIL=your-address@gmail.com
```

- **Gmail**: enable 2-factor auth, then create an
  [App Password](https://myaccount.google.com/apppasswords) — do not use your
  normal Gmail password.
- **Any other provider** (Zoho, Outlook, a domain email through your host,
  or a transactional service like Resend/SendGrid's SMTP relay): use the
  SMTP host/port/credentials they give you.
- Submissions with a filled-in hidden "company" field are silently dropped —
  that's a spam honeypot, not a bug.

Without these variables set, the form will show a friendly error instead of
crashing.

## Editing content

All copy lives directly in the page files — there's no CMS, so edits are
just text changes and a redeploy:

- Services list: `src/app/page.tsx` (`SERVICES` array, homepage preview) and
  `src/app/services/page.tsx` (`SERVICES` array, full list)
- Past events: `src/app/events/page.tsx` (`EVENTS` array)
- Company story/values: `src/app/about/page.tsx`
- Contact details, footer links: `src/components/Footer.tsx`,
  `src/app/contact/page.tsx`
- Site-wide colors/fonts: CSS variables at the top of
  `src/app/globals.css`

## Deploying

The easiest path is [Vercel](https://vercel.com) (made by the Next.js team):

1. Push this project to a GitHub repo.
2. Import it into Vercel.
3. Add the same environment variables from `.env.local` in the Vercel
   project's Settings → Environment Variables.
4. Deploy, then point your domain (vionevents.com) at the Vercel project.

Any other Node.js host (Render, Railway, a VPS with `npm run build && npm
start`) works too, as long as the environment variables are set there.
