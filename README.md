# Todo App – Full Stack (Next.js + MongoDB)

## Overview
This is a full-stack Todo application built with Next.js (App Router) and MongoDB. The app features a modern UI and now supports persistent storage and backend logic for all todo operations.

---

## Features
- **Modern UI**: Clean, responsive design using Tailwind CSS.
- **Full CRUD**: Add, toggle, and delete todos.
- **Backend API**: All todo operations are handled by Next.js API routes.
- **MongoDB Database**: Todos are stored in a MongoDB collection for persistence.
- **No file-based storage**: All previous file and in-memory logic has been removed.

---

## How It Works

### 1. MongoDB Connection
- The app uses a utility (`lib/mongodb.js`) to connect to MongoDB using a connection string from the `MONGODB_URI` environment variable.
- You must provide your own MongoDB connection string in a `.env.local` file:
  ```env
  MONGODB_URI=your_mongodb_connection_string
  ```

### 2. API Routes
- All backend logic is handled in `app/api/todos/`:
  - `GET /api/todos` – Fetch all todos
  - `POST /api/todos` – Add a new todo
  - `PATCH /api/todos/[id]` – Update a todo (toggle completed)
  - `DELETE /api/todos/[id]` – Delete a todo

### 3. Frontend Logic
- The UI is in `components/TodoApp.tsx`.
- On load, the app fetches todos from the backend API.
- All add, toggle, and delete actions call the API and update the UI accordingly.

### 4. Removed Old Logic
- All file-based and in-memory logic (`lib/db.ts`, `app/actions.ts`) has been removed.
- The app no longer reads or writes to local JSON files.

---

## How to Run
1. **Install dependencies:**
	```bash
	npm install
	```
2. **Add your MongoDB connection string:**
	- Create a `.env.local` file in the root of `todoapp/`.
	- Add:
	  ```env
	  MONGODB_URI=your_mongodb_connection_string
	  ```
3. **Start the development server:**
	```bash
	npm run dev
	```
4. **Open your browser:**
	- Visit [http://localhost:3000](http://localhost:3000)

---

## What Was Changed
- Added MongoDB connection utility (`lib/mongodb.js`).
- Created Next.js API routes for todos (CRUD) in `app/api/todos/`.
- Refactored frontend to use API calls for all todo operations.
- Removed all file-based and server action logic.
- Updated UI to fetch and update todos from the backend.
- Fixed Tailwind class warning.

---

## Next Steps
- Deploy to Vercel or your preferred platform.
- Improve error handling and loading states.

---

**Enjoy your new full-stack Todo App!**
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
