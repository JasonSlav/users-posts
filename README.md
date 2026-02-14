# Users & Posts REST API (NestJS + JWT)

## Description

This project is a RESTful API implementation built with NestJS. It includes:

- Modular architecture (Users, Auth, Posts)
- JWT-based authentication
- Database relationship between User and Post entities
- Protected endpoints using JwtAuthGuard
- End-to-End (E2E) testing with Jest & Supertest
- Database integration using Prisma ORM

This project was developed as part of an internship assignment to demonstrate an understanding of modular backend architecture and authentication flow implementation.

---

## Application Architecture

### Modular Structure

- **UsersModule** → User registration
- **AuthModule** → Login & JWT Strategy
- **PostsModule** → Post CRUD operations (protected routes)
- **PrismaService** → Database integration layer

### Database Relationship

```

User (1) --- (N) Post

````

Each Post record contains an `authorId` that references the associated User.

---

## Authentication Flow

1. The user registers an account
2. The user logs in using email and password
3. The server returns a JWT access token
4. The token is used to access protected endpoints
5. JwtAuthGuard validates the token before processing the request

---

## API Endpoints

### Users
- `POST /users` → Register a new user

### Auth
- `POST /auth/login` → Authenticate user and receive JWT

### Posts (Protected)
- `POST /posts` → Create a post
- `GET /posts` → Retrieve all posts
- `GET /posts/:id` → Retrieve a post by ID
- `DELETE /posts/:id` → Delete a post

All Post endpoints (except `GET /posts`) require a valid Bearer Token.

---

## 🛠 Tech Stack

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL / MySQL
- Passport JWT
- Jest
- Supertest

---

## 🚀 How to Run the Project

### 1. Install Dependencies

```bash
npm install
````

### 2. Set Up Environment Variables

Create a `.env` file:

```env
DATABASE_URL="your_database_url"
SECRET_KEY="your_secret_key"
```

### 3. Run Prisma Migration

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Start the Server

```bash
npm run start:dev
```

The server will run at:

```
http://localhost:3000
```

---

## Learning Objectives

Through this project, the following competencies were developed:

* Implementation of modular architecture in NestJS
* Integration of JWT-based authentication
* Database relationship management using Prisma
* Route protection using Guards
* End-to-end backend flow validation
* API testing with Supertest

---

## Notes

This project focuses exclusively on backend API development and does not include a frontend interface.
All API testing was performed using Postman and automated E2E testing.
