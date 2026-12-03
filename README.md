# Print Hub website

Website for **Print Hub Printing Services**, Abu Dhabi: a public marketing site with online quote requests (including artwork upload) and a contact form, and a staff dashboard to manage incoming requests.

- `client/`: React 19 + TypeScript + Vite, Tailwind CSS v4, React Router, TanStack Query, react-hook-form + zod
- `server/`: Node.js + Express 5 + TypeScript, SQLite (Node's built-in `node:sqlite`), multer uploads, JWT cookie auth for staff

## Requirements

Node.js 22.13+ (built and tested on Node 24) and npm.

## Setup

```bash
npm install
cp server/.env.example server/.env
# In server/.env: set JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD_HASH:
npm run admin:hash -w server -- "choose-a-password"
npm run dev
```

- Website: http://localhost:8080 (Vite proxies `/api` to the server)
- API: http://localhost:4000
- Staff dashboard: http://localhost:8080/admin

The database (`server/data/printhub.db`) and uploads folder (`server/uploads/`) are created on first start.

## Production

```bash
npm run build          # builds client/dist and server/dist
NODE_ENV=production npm start
```

The Express server serves the built site and the API on one port (`PORT`, default 4000). Put it behind HTTPS (nginx, Caddy or a host such as Render/Railway). The staff cookie is `Secure` in production. Keep `server/data` and `server/uploads` on persistent storage and back them up.

Optional: set the `SMTP_*` and `NOTIFY_EMAIL` variables to email staff when a quote or message arrives.

## Scripts (from the repo root)

| Script                               | What it does                               |
| ------------------------------------ | ------------------------------------------ |
| `npm run dev`                        | API and website together, with reload      |
| `npm run build`                      | Production build of both                   |
| `npm start`                          | Run the production server                  |
| `npm run lint`                       | ESLint (client)                            |
| `npm run typecheck`                  | TypeScript checks for both                 |
| `npm run test:run`                   | Vitest: API tests (supertest) and UI tests |
| `npm run format`                     | Prettier                                   |
| `npm run admin:hash -w server -- pw` | bcrypt hash for `ADMIN_PASSWORD_HASH`      |

## Where things live

| What                                          | File                             |
| --------------------------------------------- | -------------------------------- |
| Phone, address, hours, WhatsApp, email, links | `client/src/content/business.ts` |
| Service catalogue (names, text, features)     | `server/src/data/services.ts`    |
| Database schema                               | `server/src/db.ts`               |
| Public API (services, quotes, contact)        | `server/src/routes/public.ts`    |
| Staff API (login, quotes, messages, files)    | `server/src/routes/admin.ts`     |
| Pages                                         | `client/src/pages/`              |
| Colours and fonts                             | `client/src/index.css`           |

## API

| Method | Path                      | Auth  | Purpose                                  |
| ------ | ------------------------- | ----- | ---------------------------------------- |
| GET    | `/api/services`           |       | Service list                             |
| GET    | `/api/services/:slug`     |       | One service                              |
| POST   | `/api/quotes`             |       | Quote request (multipart, up to 5 files) |
| POST   | `/api/contact`            |       | Contact message                          |
| POST   | `/api/admin/login`        |       | Staff sign-in (sets httpOnly cookie)     |
| POST   | `/api/admin/logout`       |       | Sign out                                 |
| GET    | `/api/admin/stats`        | staff | Dashboard counts                         |
| GET    | `/api/admin/quotes`       | staff | Quote requests (`?status=`)              |
| PATCH  | `/api/admin/quotes/:id`   | staff | Update status / internal notes           |
| GET    | `/api/admin/files/:id`    | staff | Download uploaded artwork                |
| GET    | `/api/admin/messages`     | staff | Contact messages                         |
| PATCH  | `/api/admin/messages/:id` | staff | Mark read / unread                       |

## Before launch

- Confirm the details in `client/src/content/business.ts` with the client: opening hours, WhatsApp number and email are not confirmed yet (WhatsApp and email are hidden while empty).
- Replace the text wordmark in `client/src/components/Logo.tsx` with the real logo file, and add real photos of work.

## Images

Photos are free Unsplash images (Unsplash License: commercial use allowed, no attribution required), loaded from Unsplash's CDN. All of them are listed in `client/src/content/images.ts`. To use Print Hub's own photos, put files in `client/public/images/` and change the entries there to `'/images/your-file.jpg'`.

