# Venus Creations — Website + Studio Admin (Frontend Prototype)

## IMPORTANT: Extract the ZIP contents, then run from the folder containing `package.json`.

### Easiest Windows setup
1. Download `Venus_Creation_Full_System_FIXED.zip`.
2. Right-click ZIP > **Extract All...**
3. Open the extracted folder. Confirm `package.json` is visible directly inside it (not inside another nested folder).
4. Double-click `start_windows.bat`.

### Manual setup (PowerShell)
In the folder that contains `package.json`, run:
```powershell
npm install
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173).

## Admin demo login
- URL: http://localhost:5173/admin
- Email: admin@venuscreation.com
- Password: venus123

## Included
- Homepage: Hero, About, Services, Portfolio, Our Story, Booking CTA, Gallery, Contact, Footer
- Shop marketplace, category filters/search, product detail, cart drawer, demo checkout/order
- Booking modal and contact form
- Admin portal: overview, bookings/status, products CRUD, portfolio CRUD, services CRUD, messages, orders/status, settings/reset
- Light/dark toggle, responsive layouts
- Venus logo, Xyphora Prime logo, and UI reference images

## Demo / production notes
This prototype stores data in browser `localStorage`. Demo authentication is not secure. Checkout does not process payments, and no backend/database, email/WhatsApp sending, real download delivery, or multi-user sync is connected. Production deployment requires secure backend, database, authentication, payments, file storage, notifications, and server-side validation.
