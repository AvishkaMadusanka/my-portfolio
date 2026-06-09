
Contact form serverless setup
=============================

This project includes an example Vercel serverless function at `api/send-email.ts` that uses SendGrid to deliver messages submitted from the contact form.

Quick steps to enable:

1. Install dependencies locally (needed for local testing and build):

```bash
npm install
```

2. Add environment variables (Vercel dashboard / Netlify / your hosting provider):

- `SENDGRID_API_KEY` — your SendGrid API key
- `SENDGRID_FROM_EMAIL` — verified sender address (e.g. no-reply@yourdomain.com)
- `SENDGRID_TO_EMAIL` — destination for incoming messages (defaults to `SENDGRID_FROM_EMAIL`)
- `VITE_CONTACT_ENDPOINT` — optional: if you want the client to POST to a custom endpoint (e.g. `https://<your-deploy>/api/send-email`). If you deploy to Vercel, the default endpoint is `/api/send-email` on the same origin.

3. Deploy to Vercel (recommended) or another provider that supports serverless functions. On Vercel, `api/send-email.ts` will be available at `https://<your-deploy>/api/send-email`.

4. Optional: If you prefer Formspree instead of a server, set `VITE_FORMSPREE_ENDPOINT` in your `.env` and the client will use it.

Notes and security:

- Keep `SENDGRID_API_KEY` secret — store it in your provider's environment settings, never in the repo.
- The example function performs simple validation. Consider adding spam protection (reCAPTCHA or a honeypot) for public sites.
- If your provider doesn't support Node SendGrid, you can replace the function implementation with an HTTP client that calls SendGrid's REST API.
