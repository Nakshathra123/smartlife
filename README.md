# SmartLife

A full-stack web app that tracks important dates and sends email reminders.

**Live demo:** https://smartlife-mswv.onrender.com
(The free server may take up to a minute to wake up.)

## Features
- Register and log in (hashed passwords, JWT)
- Add, edit and delete items across several categories
- Search and filter
- "Days left" colour indicators
- Email reminders within 7 days of the date and on the day
- Responsive design
- Rate limiting, security headers and input checks

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, Mongoose, node-cron
- **Database:** MongoDB Atlas
- **Services:** Brevo (email), Render (hosting), cron-job.org (daily wake-up)

## Screenshots
![Login](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)

## Run Locally
1. Clone the repository.
2. Create `server/.env` with `MONGO_URI`, `JWT_SECRET`, `BREVO_API_KEY` and `SENDER_EMAIL`.
3. In `server`: `npm install`, then `npm start`.
4. In `client`: `npm install`, then `npm run dev`.

## Known Limitations
- No email verification or password reset
- The login token is stored in localStorage
- Free hosting sleeps when unused

## Future Improvements
- Repeating reminders, document uploads, charts and PWA support