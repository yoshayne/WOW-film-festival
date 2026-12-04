# WSO Festival Website

Public website + staff admin for the WSO Theatre, Film & Creative Arts Festival.
Built with Next.js and Payload CMS, PostgreSQL, deployed from GitHub to Railway.

- Website: `/`
- Staff admin: `/admin`

## What staff can do in `/admin`

| Section | What it does |
| --- | --- |
| **Home Page** | Edit the hero text, dates, buttons, category strip, featured guests and the Experience Columbia band. Swap the hero and skyline images. |
| **Pages** | Create new pages (About, Schedule, Passes, ...). Add sections: text, image, image + text, guest grid, call-to-action. Save as draft, then publish. |
| **Guests** | Add guests with photo, role and bio. They appear on `/guests` and can be featured on the home page. |
| **Media** | Upload, replace and delete images. |
| **Site Settings** | Menu links, tickets/passes link, footer text and social links. |
| **Users** | Admins can add staff. Roles: Admin and Editor. |

After creating a page, add it to the menu in **Site Settings -> Menu**.

## Run it on your computer (optional)

1. `cp .env.example .env` and fill in `DATABASE_URL` and `PAYLOAD_SECRET`
2. `npm install`
3. `npm run payload migrate`
4. `npm run dev`, then open http://localhost:3000/admin to create the first admin user

## Deploy on Railway

1. In Railway, create a project -> **Deploy from GitHub repo** -> pick this repo, branch `main`.
2. Add a **PostgreSQL** database to the project.
3. Add a **Bucket** to the project (for uploaded images).
4. On the web service -> **Variables**, set:
   - `DATABASE_URL` = reference the Postgres service's connection URL
   - `PAYLOAD_SECRET` = a long random string (keep it private, never change it later)
   - `NEXT_PUBLIC_SERVER_URL` = the public URL of the site (e.g. `https://your-site.up.railway.app`)
   - Bucket variables: on the Bucket's **Credentials** tab click **Add to Service**, pick the web service and the style *AWS SDK (Generic)*, and keep the default names (`BUCKET_URL`, `BUCKET_NAME`, `BUCKET_REGION`, `BUCKET_ACCESS_KEY_ID`, `BUCKET_SECRET_ACCESS_KEY`)
5. Set the service's **Build command** to `npm run build` and **Start command** to `npm run start`
   (the start command applies database updates automatically before launching).
6. Open `/admin` on the live site and create the first user. That user becomes the owner account.

Do not commit real passwords or keys to GitHub. Keep them in Railway Variables.

## Not built yet (planned later)

Events/schedule management, sponsors, "duplicate last year" festival workflow, badges, QR check-in,
catalog and signage PDFs, online ticket sales (the Passes button links to an outside ticket page).

## Reference

`reference/home-mockup.webp` is the approved home page design.
