# Events Ticketing System (ETS)

Separate full-stack ticket booking app (same business rules as the O2 assignment app, **different brand + UI + database + SMTP**).

- **Name:** Events Ticketing System  
- **Stack:** Node.js + Express, MongoDB Atlas + Mongoose, Tailwind-free custom CSS (Syne + IBM Plex Sans), vanilla JS  
- **Port:** `3001` (so it can run beside the O2 app on `3000`)  
- **Database:** `events-ticketing-system` (not `o2-ticket-booking`)  
- **SMTP:** dedicated `SMTP_*` keys in this project’s `.env` only  

## Quick start

```bash
cd Events-Ticketing-System
cp .env.example .env   # already created locally
npm install
npm run seed
npm run dev            # http://localhost:3001
```

### Admin
- Email: `admin@events-ticketing.local`
- Password: `EventsAdmin123!`

### SMTP (this app only)
Use a **different** Gmail App Password / mailbox than the O2 project:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_ets_gmail@gmail.com
SMTP_PASS=your_ets_app_password
SMTP_FROM="Events Ticketing System <your_ets_gmail@gmail.com>"
```

If SMTP is empty, Ethereal preview links appear in the UI.

## UI differences vs O2 Tickets app
- Forest green + lime palette (not rose/pink)
- Syne display font + IBM Plex Sans
- Mobile **bottom dock** navigation (not hamburger drawer)
- Seat types as **horizontal price rows** (not card grid)
- Admin titled “control room” with tab chips

## Features (same rules)
Register + email verify, guest checkout, discounts, simulated card pay, QR tickets, cancel/amend, admin stats/lookup/CRUD, user delete cascade, Jest tests.
