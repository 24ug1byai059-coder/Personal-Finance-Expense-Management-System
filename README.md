# Personal Finance & Expense Management System (PFEMS)

A full-stack student project for recording income and expenses, managing monthly category budgets, monitoring 80% and 100% budget thresholds, and reviewing personal financial activity.

## Features

- Register and sign in with hashed passwords and JWT authentication.
- Record income and expenses with category, amount, date, payment method and description.
- Dashboard with current-month income, expenses, net balance and category spending breakdown.
- Monthly expense budgets with 80% warning and 100% limit indicators.
- Delete transactions, export transactions to CSV, and print/save the dashboard as PDF using the browser print dialog.
- PostgreSQL storage and server-side ownership checks for user data.

## Technology stack

- Frontend: React, Vite, Recharts, Lucide
- Backend: Node.js, Express
- Database: PostgreSQL
- Authentication: bcrypt password hashing and JSON Web Tokens

## Team

| Member | USN | Responsibility |
|---|---|---|
| CHIRAG P | 1BY24AI035 | Requirements, project management and documentation |
| DEVARAJ | 1BY24AI039 | UI design and architecture |
| B C YASHAS RAJ | 1TD24AI043 | Development and testing |

## Prerequisites

Install Node.js 20+ and PostgreSQL 14+.

## Run locally

### 1. Clone and install dependencies

```bash
git clone https://github.com/24ug1byai059-coder/Personal-Finance-Expense-Management-System.git
cd Personal-Finance-Expense-Management-System
npm install
npm run install:all
```

### 2. Create the PostgreSQL database

Create an empty database named `pfems`, then run:

```bash
createdb pfems
psql -d pfems -f database/schema.sql
```

### 3. Configure the backend

Copy the root `.env.example` to `server/.env`. Set your own database password and a long, random JWT secret (at least 32 characters).

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/pfems
JWT_SECRET=replace_with_a_long_random_secret_at_least_32_characters
CLIENT_ORIGIN=http://localhost:5173
```

Never commit `server/.env`, credentials or real financial data.

### 4. Start the frontend and API

From the repository root:

```bash
npm run dev
```

Open http://localhost:5173. The API health check is http://localhost:5000/api/health.

Newly registered accounts are automatically seeded with common income and expense categories.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/categories` | List the signed-in user's categories |
| GET / POST | `/api/transactions` | List or create transactions |
| DELETE | `/api/transactions/:id` | Delete an owned transaction |
| GET / POST | `/api/budgets` | List or save monthly budgets |
| GET | `/api/health` | API health check |

Protected routes require `Authorization: Bearer <token>`.

## Architecture

```text
React + Vite browser app
        |
        | JSON REST API
        v
Node.js + Express server
        |
        v
PostgreSQL database
```

## Git workflow

Create feature branches and open pull requests into `main`. The report's planned workflow is:

`To Do → In Progress → Review → Done`

Require at least one teammate review and passing CI checks before merging to `main`.

## Security and project notes

- Use a strong private JWT secret and a restricted database user.
- The API hashes passwords, validates inputs and checks record ownership.
- The current prototype stores its JWT in browser local storage. Before production use, consider secure HTTP-only cookies with CSRF protection, HTTPS, monitoring, backups and a security review.
- PDF output is available through the browser print dialog (choose “Save as PDF”).
- Automated tests, deployment automation and CI workflows remain future improvements.
- This academic application is not a banking integration or a financial-advice service.

## Project links

- GitHub repository: https://github.com/24ug1byai059-coder/Personal-Finance-Expense-Management-System
- GitHub Projects: https://github.com/users/24ug1byai059-coder/projects/1
- Jira: add the new PFEMS Jira board URL after the separate Jira project is created. The existing KAN board is not the PFEMS project.

---
Prepared for Software Engineering and Project Management (BCS501).
