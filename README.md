# 🚌 TicketBari — Online Ticket Booking Platform

A full-stack Online Ticket Booking Platform built with the MERN stack where users can discover and book travel tickets (Bus, Train, Launch, Plane, etc.). The platform supports three user roles: **User**, **Vendor**, and **Admin**.

---

## 🌐 Live URL

🔗 [https://my-assignment-10-gamma.vercel.app](https://my-assignment-10-gamma.vercel.app)

---

## 🔑 Admin Credentials

| Field    | Value           |
| -------- | --------------- |
| Email    | admin@gmail.com |
| Password | Faruk1022       |

## 🧑‍💼 Vendor Credentials

| Field    | Value                 |
| -------- | --------------------- |
| Email    | mdakash1022@gmail.com |
| Password | Faruk1022             |

---

## 🔗 GitHub Repositories

- **Client:** [https://github.com/md-akash-hasan/assignment-10-fontend](https://github.com/md-akash-hasan/assignment-10-fontend)
- **Server:** [https://github.com/md-akash-hasan/assignment-10-backend](https://github.com/md-akash-hasan/assignment-10-backend)

---

## ✨ Key Features

### 👤 User

- Register & login with email/password or Google (BetterAuth)
- Browse and search tickets by route and transport type
- Book tickets with quantity selection
- Pay via Stripe after vendor approval
- View booking history, status, and transaction records
- Download PDF ticket after payment _(optional)_
- Cancel booking before vendor accepts _(optional)_

### 🧑‍💼 Vendor

- Add tickets with details (route, price, transport type, perks, etc.)
- Manage added tickets (update/delete)
- Accept or reject user booking requests
- View revenue overview with charts

### 🛡️ Admin

- Approve or reject vendor-submitted tickets
- Manage all users (assign roles, mark vendor as fraud)
- Advertise up to 6 tickets on the homepage
- Full control over platform content

### 🌟 General

- Dark/Light mode toggle
- Fully responsive (mobile, tablet, desktop)
- Search by From → To location
- Filter by transport type
- Sort by price (Low to High / High to Low)
- Pagination on All Tickets page
- JWT-protected API routes
- Countdown timer on ticket cards
- Loading spinners & 404 error page

---

## 📦 NPM Packages Used

### Client

| Package                   | Purpose                         |
| ------------------------- | ------------------------------- |
| `react`                   | UI library                      |
| `react-router-dom`        | Client-side routing             |
| `axios`                   | HTTP requests                   |
| `better-auth`             | Authentication (email + Google) |
| `@stripe/react-stripe-js` | Stripe payment UI               |
| `react-hook-form`         | Form management                 |
| `swiper`                  | Homepage slider                 |
| `recharts`                | Revenue charts                  |
| `react-hot-toast`         | Toast notifications             |
| `tailwindcss`             | Utility-first CSS               |
| `date-fns`                | Date formatting                 |

### Server

| Package        | Purpose                       |
| -------------- | ----------------------------- |
| `express`      | Node.js web framework         |
| `mongoose`     | MongoDB ODM                   |
| `dotenv`       | Environment variables         |
| `cors`         | Cross-origin resource sharing |
| `jsonwebtoken` | JWT auth                      |
| `stripe`       | Stripe payment backend        |
| `better-auth`  | Auth provider                 |

---

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** BetterAuth (Email + Google OAuth)
- **Payment:** Stripe
- **Image Upload:** ImgBB
- **Deployment:** Vercel (Client) / Render (Server)

---

## ⚙️ Environment Variables

### Client (`.env`)

```
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
MONGO_DB_URI=your_mongodb_connection_string
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_BACKEND_URL=http://localhost:9090
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### Server (`.env`)

```
MONGO_DB_URI=your_mongodb_connection_string
PORT=9090
CLIENT_URL=http://localhost:3000
```

---

## 🚀 Getting Started Locally

```bash
# Clone the repos
git clone https://github.com/md-akash-hasan/assignment-10-fontend.git
git clone https://github.com/md-akash-hasan/assignment-10-backend.git

# Install client dependencies
cd assignment-10-fontend
npm install
npm run dev

# Install server dependencies
cd assignment-10-backend
npm install
npm start
```

---

## 📄 License

This project was built as part of a selection assessment. All rights reserved.
