# ORRA

A spatial studio site for ORRA. The homepage is a full-screen portal hero, then studio, services, selected work, FAQ, and contact.

**Live:** [https://orra-nine.vercel.app](https://orra-nine.vercel.app)

Vercel project: [muhammadrehankamboh/orra](https://vercel.com/muhammadrehankamboh/orra)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Studio homepage: hero, about, services, selected work, FAQ, contact, footer |
| `/work/[slug]` | A project page. Slugs include `nova-studio`, `zenith-labs`, `echoify`, and `vertex-agency` |

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript and Tailwind CSS 4
- Instrument Sans
- Framer Motion, GSAP, and Lenis for the refresh intro, type reveals, and smooth scroll

The accent is `#00f5a0`. The wordmark in the header, footer, refresh screen, and browser tab is the green folded hex.
