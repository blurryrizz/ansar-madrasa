# Production deployment: Hostinger + Supabase

This project is a Vite + React single-page application. The intended production split is:

- **GitHub:** source code and version history.
- **Hostinger:** serves the built frontend files from `dist/`.
- **Supabase:** database, authentication, file storage, and server-side Edge Functions.

## 1. Build the website

Use Node.js compatible with the Vite version in `package.json`.

```bash
npm ci
npm run build
```

The production website is generated in `dist/`. Upload the **contents** of that directory to the document root configured for the domain (commonly `public_html/` on shared hosting).

The `public/.htaccess` file is copied into `dist/` by Vite. It provides history-route fallback for React Router on Apache hosting. If the selected Hostinger product uses a Node.js application server or a different web server, use that product's routing configuration instead.

## 2. Configure Supabase

Create a Supabase project and copy its Project URL and publishable key.

For local development, copy `.env.example` to `.env.local` and replace the placeholders.

For Hostinger deployments, configure these as **build-time environment variables** in the deployment/build settings:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Vite embeds `VITE_*` variables into the browser bundle. They are public values, not secrets. Supabase Row Level Security (RLS) must protect every exposed table and storage bucket.

**Never put a Supabase secret key or legacy service-role key in a `VITE_*` variable, frontend source file, or committed environment file.** Keep privileged credentials only in Supabase Edge Function secrets or another trusted server environment.

After changing build-time variables, rebuild and redeploy the frontend.

## 3. Supabase responsibilities

Use Supabase for dynamic content and user-generated files, including notices, schedules, admission applications, student records, gallery uploads, and private application documents. Do not commit uploaded school content into the frontend repository.

Private student and guardian documents must use private storage buckets and authorization policies. Publicly published notices and gallery media can use appropriately scoped public access.

## 4. React Router and direct links

The included Apache `.htaccess` sends unknown paths to `index.html`, allowing client-side routes to load when opened directly. Confirm this works on the selected hosting product before launch.

## 5. Production checklist

- Add the production domain to Supabase Authentication's allowed Site URL and redirect URL list.
- Configure RLS policies before exposing database tables to the browser.
- Keep admin invitation and privileged account-management operations in Edge Functions.
- Configure email delivery for authentication and invitations.
- Enable backups and test a restore process.
- Test sign-in, sign-out, direct route refresh, uploads, admission submission, and role restrictions.
- Use a staging Supabase project for testing schema changes before production.

This repository currently contains the frontend foundation only. Database migrations, RLS policies, Supabase client integration, admin dashboard, and Edge Functions must be implemented and tested before the site is used for real student records.
