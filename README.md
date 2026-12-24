# Personal Finance & Expense Management System

A web application planned to help users record personal income and expenses, manage monthly category budgets, receive budget-threshold alerts, and review financial summaries.

> **Project status:** The SEPM report defines the requirements, proposed architecture and development plan. The repository currently contains project documentation; application source code and executable setup scripts have not yet been added. Planned features are not presented as completed functionality.

## Table of contents

1. [Project overview](#1-project-overview)
2. [Objectives and planned features](#2-objectives-and-planned-features)
3. [Technology stack](#3-technology-stack)
4. [Team](#4-team)
5. [Proposed architecture and data model](#5-proposed-architecture-and-data-model)
6. [Development plan](#6-development-plan)
7. [Repository setup](#7-repository-setup)
8. [Environment and security](#8-environment-and-security)
9. [Team Git workflow](#9-team-git-workflow)
10. [Testing and quality plan](#10-testing-and-quality-plan)
11. [Project management](#11-project-management)

---

## 1. Project overview

Personal Finance & Expense Management System is a proposed web application for keeping income, expenses and monthly budgets in one place. It aims to help users understand their spending through a dashboard, category-wise budget progress, alerts and monthly reports.

The project is being planned as part of **Software Engineering and Project Management (BCS501)** at **BMS Institute of Technology & Management**, Department of Artificial Intelligence and Machine Learning, Academic Year **2026–2027**.

### Problem statement

Income and expenses may be spread across cash, bank transfers, cards and payment applications. Keeping track of these separately makes it difficult to understand spending and identify overspending early. This project proposes one application for recording transactions, setting monthly category budgets and reviewing financial activity.

## 2. Objectives and planned features

- User registration and login.
- Record income and expenses with amount, date, category, payment method and optional note.
- Dashboard showing balance, monthly totals and budget progress.
- One monthly budget for each expense category.
- Alerts when spending reaches **80%** and **100%** of a budget limit.
- Search and filter transactions, including by date and category.
- Monthly summaries with optional PDF and CSV export.
- Administrator support for maintaining default categories.

## 3. Technology stack

| Layer | Proposed technology |
|---|---|
| Frontend | React |
| Backend/API | Node.js with Express |
| Database | PostgreSQL |
| Communication | JSON over HTTPS |

The planned architecture is a three-tier web application: a browser-based React client, an Express API server and a PostgreSQL database. These are the technologies specified in the project report; implementation details may be refined as development begins.

## 4. Team

| Member | USN | Responsibility | Suggested Git branch |
|---|---|---|---|
| CHIRAG P | 1BY24AI035 | Requirements, project management and documentation | `chirag` |
| DEVARAJ | 1BY24AI039 | UI design and architecture | `devaraj` |
| B C YASHAS RAJ | 1TD24AI043 | Development and testing | `yashas-raj` |

Branch names are suggestions; the team can agree on different names.

## 5. Proposed architecture and data model

### Main data entities

- **User:** name, unique email and password hash.
- **Category:** category name and income/expense type, associated with its owner.
- **Transaction:** owner, category, positive decimal amount, date, payment method and note.
- **Budget:** owner, category, month and positive limit amount.
- **Notification:** owner, message and created/read timestamps.

### Important design rules

- Use decimal database types for financial amounts rather than floating-point values.
- Enforce record ownership on every relevant query so one user cannot access another user's financial information.
- Validate transaction amounts, dates and category ownership on the server.
- Store password hashes, not plain-text passwords.

## 6. Development plan

The report proposes incremental development with four reviewed increments:

| Increment | Planned work |
|---|---|
| 1 — Foundation | Repository, database, CI and user accounts |
| 2 — Transactions | Categories, income, expenses and search |
| 3 — Budgeting | Monthly budgets, alerts and dashboard |
| 4 — Reporting | Reports, export and verification |

### Six-week schedule

1. Week 1 — Requirements and project plan.
2. Week 2 — Design approval and foundation increment.
3. Week 3 — Transactions increment.
4. Week 4 — Budgeting increment.
5. Week 5 — Reporting increment.
6. Week 6 — Testing, report and demonstration.

## 7. Repository setup

### Repository

```text
https://github.com/24ug1byai059-coder/Personal-Finance-Expense-Management-System
```

### Clone the repository

```bash
git clone https://github.com/24ug1byai059-coder/Personal-Finance-Expense-Management-System.git
cd Personal-Finance-Expense-Management-System
```

### Current setup status

The repository currently contains this README. The React application, Express server, PostgreSQL schema/migrations, dependency manifests and run scripts still need to be committed. Therefore, application installation and run commands are intentionally not listed yet; they will be added once the actual project files are in place.

### Planned repository organization

The following is a suggested structure, not a claim about files that already exist:

```text
Personal-Finance-Expense-Management-System/
├── client/                 # React frontend
├── server/                 # Node.js + Express backend
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── middleware/
│   └── tests/
├── database/               # PostgreSQL schema and migrations
├── docs/                   # Requirements, diagrams and project notes
├── .gitignore
└── README.md
```

## 8. Environment and security

When application configuration is added:

- Keep local secrets and database credentials in an untracked `.env` file.
- Commit an `.env.example` containing variable names and safe placeholder values only.
- Never commit passwords, API keys, real personal financial records or database credentials.
- Use HTTPS in deployed environments, hashed passwords, CSRF protection, login rate limiting and parameterised database queries.
- Restrict database access to the application and protect each user's records with server-side ownership checks.

## 9. Team Git workflow

The project report specifies separate branches, reviewed pull requests and a protected main branch.

### Suggested workflow

1. Start each task from the latest `main` branch.
2. Work on the member's own branch or a short-lived feature branch.
3. Commit focused changes with clear messages.
4. Push the branch and open a pull request targeting `main`.
5. Request at least one teammate review.
6. Merge only after approval and passing CI checks.

### Common Git commands

```bash
git switch main
git pull origin main
git switch -c feature/short-description

# After making and checking your changes
git status
git add <changed-files>
git commit -m "Describe the change"
git push -u origin feature/short-description
```

Open a pull request on GitHub and set **base: `main`** and **compare: your feature branch**. Do not commit secrets or local environment files.

## 10. Testing and quality plan

The report identifies these planned checks:

- Unit tests for transaction totals and budget calculations.
- Access-control tests to ensure users can only access their own records.
- Validation tests for amounts and category ownership.
- Tests for database rollback and prevention of partial writes.
- Backup and restore checks.
- Keyboard navigation, contrast and zoom checks for accessibility.
- Fresh-clone setup verification and automated CI.

The report's performance target is p95 response time under 2 seconds with 100 users and 10,000 transactions. This is a target to verify, not a measured result.

## 11. Project management

The planned Jira Kanban workflow is:

`To Do → In Progress → Review → Done`

The report proposes team check-ins twice a week, a review at the end of each increment, and tracking risks and defects as Jira work items.

**Jira board:** Add the team's actual Jira board URL when it is available.

---

## Academic reference

Prepared from the team's *Personal Finance & Expense Management System — SEPM CCA Team Report* for Software Engineering and Project Management (BCS501), Academic Year 2026–2027.
