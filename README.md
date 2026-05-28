# WolfFitness

WolfFitness is a full-stack fitness e-commerce application with a customer storefront, an admin dashboard, and a Node.js/Express API. The project supports product browsing, cart management, authentication, order placement, admin product management, Stripe payments, and GitHub-based product image storage.

## Features

- Customer registration and login
- Product listing and product details
- Product search and filtering
- Shopping cart with size and quantity selection
- Cash on delivery and Stripe checkout
- User order history
- Admin login
- Admin product creation and deletion
- Admin order management and status updates
- Product image upload through the GitHub API
- MongoDB database for users, products, carts, and orders

## Tech Stack

- React
- Vite
- Tailwind CSS
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- Stripe
- GitHub API

## Project Structure

```text
WolfFitness/
|-- admin/      # Admin dashboard
|-- backend/    # Express API and database models
|-- frontend/   # Customer storefront
`-- README.md
```

## Environment Variables

Create a `.env` file inside `backend/`:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
GITHUB_TOKEN=your_github_personal_access_token
GITHUB_USERNAME=your_github_username
GITHUB_REPO=your_product_images_repo
STRIPE_SECRET_KEY=your_stripe_secret_key
```

Create a `.env` file inside `frontend/`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Create a `.env` file inside `admin/`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

## Database Setup

The backend connects to a MongoDB database named `WolfFitness`:

```js
mongoose.connect(`${process.env.MONGODB_URI}/WolfFitness`)
```

To run the project with existing data, import the JSON exports into MongoDB:

- `WolfFitness.products.json` into the `products` collection
- `WolfFitness.users.json` into the `users` collection
- `WolfFitness.orders.json` into the `orders` collection

MongoDB data is not stored in this repository. Use MongoDB Atlas or a local MongoDB instance.

## Run Locally

Install and start the backend:

```bash
cd backend
npm install
npm run server
```

Install and start the customer frontend:

```bash
cd frontend
npm install
npm run dev
```

Install and start the admin dashboard:

```bash
cd admin
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:4000
```

The Vite apps will show their local URLs in the terminal.

## API Overview

User routes:

```text
POST /api/user/register
POST /api/user/login
POST /api/user/admin
```

Product routes:

```text
GET  /api/product/list
POST /api/product/add
POST /api/product/remove
POST /api/product/single
```

Cart routes:

```text
POST /api/cart/add
POST /api/cart/update
POST /api/cart/get
```

Order routes:

```text
POST /api/order/place
POST /api/order/stripe
POST /api/order/verifyStripe
POST /api/order/userorders
POST /api/order/list
POST /api/order/status
```

## Deployment Notes

Recommended deployment setup:

- Frontend: Vercel or Netlify
- Admin dashboard: Vercel or Netlify
- Backend: Render, Railway, or another Node.js hosting provider
- Database: MongoDB Atlas
- Product images: GitHub repository used through the GitHub API

When deploying, add the same environment variables in the hosting provider dashboard. Do not commit `.env` files or private service keys.

## Security Notes

This repository intentionally ignores:

- `node_modules`
- `.env` files
- `serviceacckey.json`

Before making the repository public, rotate any credentials that were previously exposed locally or shared by mistake, including MongoDB passwords, GitHub tokens, Stripe keys, and Firebase service keys.
