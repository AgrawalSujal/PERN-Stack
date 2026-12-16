# PERN Server API

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

A REST API for managing products, categories, users, profiles, and orders. Built with Express, Prisma ORM, and PostgreSQL.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database and migrations](#database-and-migrations)
- [API endpoints](#api-endpoints)
- [Project structure](#project-structure)
- [Security note](#security-note)

## Features

- Product creation, listing, lookup, update, and deletion
- Product filtering, searching, statistics, and price grouping
- Product categories and product-category relationships
- User, profile, and order endpoints
- PostgreSQL access through Prisma Client and the `pg` driver adapter

## Tech stack

- Node.js with ES modules
- Express 5
- Prisma ORM 7
- PostgreSQL

## Getting started

### Prerequisites

- Node.js and npm
- Access to a PostgreSQL database

### Install and run

From the `server` directory:

```bash
npm install
```

Create a `.env` file as described in [Environment variables](#environment-variables), then generate Prisma Client and apply the existing migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the development server:

```bash
npm run dev
```

The API listens on port `8001` by default. Set `PORT` in `.env` to use another port. For a regular start without file watching:

```bash
npm start
```

The root endpoint can be used as a basic server check:

```http
GET /
```

## Environment variables

Create `server/.env` and set your database connection:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
PORT=8001
```

Replace the placeholders with your PostgreSQL connection details. If your password contains special characters, URL-encode them. Keep `.env` private; do not commit database credentials.

## Database and migrations

The Prisma schema is in `prisma/schema.prisma`, and migration history is stored in `prisma/migrations/`.

After changing the schema, create and apply a migration with a descriptive name:

```bash
npx prisma migrate dev --name describe_your_change
```

Check migration status with:

```bash
npx prisma migrate status
```

Commit migration files along with schema changes so other environments can apply the same database updates.

## API endpoints

All request and response bodies use JSON. Send `Content-Type: application/json` with JSON requests.

### Health

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Check that the server is responding |

### Products

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/product/create` | Create a product. Body: `{ "name": "Desk", "price": 149.99 }` |
| `GET` | `/product/all` | List products |
| `GET` | `/product/:id` | Get a product by ID |
| `PUT` | `/product/:id` | Update a product. Body may include `name` and/or `price` |
| `DELETE` | `/product/:id` | Delete a product |
| `GET` | `/product/filter?price=100&name=desk&page=1&limit=10` | Filter by minimum price and optional name; supports pagination |
| `GET` | `/product/search?name=desk` | Search product names |
| `GET` | `/product/stats` | Get product count and price aggregates |
| `GET` | `/product/group-by-price` | Group products by price |
| `POST` | `/product/create-category` | Create a category. Body: `{ "name": "Furniture" }` |
| `PUT` | `/product/update-category` | Connect categories to a product. Body: `{ "productId": 1, "categoryId": [1, 2] }` |

### Users and profiles

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/user/create` | Create a user. Body requires `name`, `email`, and `password`; `age` is optional |
| `GET` | `/user/all` | List users with their orders |
| `GET` | `/user/all-profile` | List users with their profiles |
| `POST` | `/user/create-profile` | Create a profile. Body: `{ "bio": "About me", "userId": 1 }` |

### Orders

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/order/create` | Create an order. Body: `{ "total": 49.99, "userId": 1 }` |

## Project structure

```text
server/
├── config/             # Prisma Client and database connection
├── controllers/        # Request handlers
├── prisma/
│   ├── migrations/     # Database migration history
│   └── schema.prisma   # Database models and relations
├── routes/             # Express route definitions
├── index.js            # Express application entry point
├── package.json
└── prisma7.config.ts   # Prisma CLI configuration
```

## Security note

Authentication is not implemented yet. The current user creation endpoint stores and returns the password directly. Do not use real user credentials until passwords are securely hashed and excluded from API responses.
