# Keerthy Medical Stores, Karimnagar

Website for Keerthy Medical Stores Pvt Ltd (Karimnagar branch), a 24-hour pharmacy.
Next.js + Tailwind CSS, static export (`out/`), hosted on Vercel's free Hobby plan.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Edit store details

All contact details, offers and links live in `lib/site.ts`.

## To confirm with the client (search the code for `TODO(client)`)

- [ ] WhatsApp number (currently +91 87126 13576) — `lib/site.ts`
- [ ] Delivery area — `lib/site.ts`, FAQ in `app/page.tsx`
- [ ] Exact Google reviews link from the Business Profile — `lib/site.ts`
- [ ] Production domain — `lib/site.ts`
- [ ] Product categories they stock — `app/page.tsx`
- [ ] Accepted payment methods (FAQ) — `app/page.tsx`
- [ ] Real logo (placeholder in `components/Logo.tsx` and `app/icon.svg`)

Confirmed by the client: door delivery numbers +91 87126 13575 and +91 87126 13576,
20% off on all items, free door delivery with no minimum order.

## Deploy (Vercel, free)

Import this GitHub repository at vercel.com/new. Vercel detects Next.js and the
static export automatically; no settings or environment variables are needed.
