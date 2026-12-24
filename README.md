# Personal Finance & Expense Management System

A web application proposed to help users record personal income and expenses, manage monthly category budgets, receive budget-threshold alerts, and review financial summaries.

> **Project status:** This repository is the project workspace. The accompanying SEPM report describes the proposed design, requirements, architecture and implementation plan. Features should be marked complete only after they are implemented and tested.

## Project information

- **Course:** Software Engineering and Project Management (BCS501)
- **Institution:** BMS Institute of Technology & Management
- **Department:** Artificial Intelligence and Machine Learning
- **Academic year:** 2026–2027
- **Proposed technology stack:** React, Node.js, Express and PostgreSQL
- **Repository:** https://github.com/24ug1byai059-coder/Personal-Finance-Expense-Management-System

## Team

| Member | USN | Responsibility |
|---|---|---|
| CHIRAG P | 1BY24AI035 | Requirements, project management and documentation |
| DEVARAJ | 1BY24AI039 | UI design and architecture |
| B C YASHAS RAJ | 1TD24AI043 | Development and testing |

## Problem statement

Income and expenses may be spread across cash, bank transfers, cards and payment applications. This project proposes one place to record transactions, plan category-wise monthly budgets and review spending.

## Objectives and planned features

- Register and log in to a personal account.
- Record income and expenses with amount, date, category, payment method and optional note.
- View balance, monthly totals and budget progress on a dashboard.
- Set one monthly budget for each expense category.
- Show alerts when a budget reaches **80%** and **100%** of its limit.
- Filter/search transactions, including by date and category.
- Generate monthly summaries and optionally export them as PDF or CSV.
- Allow an administrator to maintain default categories.

## Proposed technology

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend/API | Node.js with Express |
| Database | PostgreSQL |
| Client-server communication | JSON over HTTPS |

The application is planned as a three-tier system: browser-based client, API server and PostgreSQL database.

## Data model (proposed)

The report identifies these main data entities:

- **User:** name, unique email and password hash.
- **Category:** category name and income/expense type, associated with its owner.
- **Transaction:** owner, category, positive decimal amount, date, payment method and note.
- **Budget:** owner, category, month and positive limit amount.
- **Notification:** owner, message and created/read timestamps.

Financial amounts should use decimal types rather than floating-point types. Queries must enforce record ownership so one user cannot access another user's financial data.

## Development approach

The team plan uses incremental development with four reviewed increments:

1. **Foundation:** repository, database, CI and user accounts.
2. **Transactions:** categories, income, expenses and search.
3. **Budgeting:** monthly budgets, alerts and dashboard.
4. **Reporting:** reports, export and verification.

The report proposes a six-week schedule: requirements and planning (week 1), design/foundation (week 2), transactions (week 3), budgeting (week 4), reporting (week 5), and testing/report/demo (week 6).

## Version control and collaboration

The project report proposes:
- Separate feature branches for changes.
- Small pull requests reviewed before merging.
- Merge to the main branch only after one approval and passing CI.
- Jira Kanban workflow: **To Do → In Progress → Review → Done**.
- Team check-ins twice a week and an increment review at the end of each increment.

## Quality, security and testing plan

Planned checks include:
- Unit tests for totals and budget calculations.
- Ownership/access-control tests for user data.
- Validation of amounts and category ownership.
- Hashed passwords, HTTPS, CSRF protection and login rate limiting.
- Parameterised database queries.
- Tests for rollback/no partial writes, plus backup and restore checks.
- Keyboard, contrast and zoom checks for accessibility.
- A fresh-clone setup check and CI run.

Performance target in the report: p95 response time under 2 seconds with 100 users and 10,000 transactions. These are targets to verify, not claimed test results.

## Getting started

The report proposes React, Node.js/Express and PostgreSQL, but this repository was empty when this README was added. Installation commands, environment variables, database migrations and run scripts will be documented here once the application source code and configuration are committed.

Never commit passwords, API keys, database credentials, real personal financial records or other secrets. Use a local environment file and provide a safe example configuration without real credentials.

## Project management

A Jira Kanban board is planned for tracking work. Add the team's actual Jira board URL here when it is available.

## Academic reference

This README is based on the team's *Personal Finance & Expense Management System — SEPM CCA Team Report* for Software Engineering and Project Management (BCS501), Academic Year 2026–2027.
