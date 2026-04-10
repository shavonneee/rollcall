# Rollcall - A vulnerable Next.js web app

## Introduction

**Rollcall** is an intentionally vulnerable web application built with **Next.js**, **Node.js** and **MySQL**. It simulates a student event registration portal and is designed to be used as part of a **white-box penetration testing** exercise.

## Application Overview

RollCall is a simple student self-registration portal for events. No authentication is required to register -- students simply fill in their particulars and submit. After submission, their details appear on a public dashboard page with all "Registered Students" that anyone can view. Students may also log in to their automatically created accounts after registration to manage their own registration details.

## Challenge

There are **three vulnerabilities** to find and exploit:

- **XSS:** A vulnerability allows client-side execution of scripts in the browser of anyone who views it.
- **Broken Access Control:** An unauthenticated endpoint exposes sensitive data that should be protected is present.
- **RCE:** An unauthenticated feature allows for remote execution of code, allowing attackers to write files to arbitrary locations on the server.

This challenge is intended to be treated as a **white-box penetration test** -- read the source code!

## Tech Stack

- **Frontend/Backend:** Next.js (Pages Router)
- **Runtime:** Node.js
- **Database:** MySQL
- **Deployment:** Docker + Docker Compose

## How to begin

Clone the repository and use [Docker Compose](https://docs.docker.com/compose/install/linux/) to launch the app:

```bash
git clone https://github.com/shavonneee/rollcall.git
cd rollcall
docker compose up --build
```

The app will subsequently be accessible at http://localhost:3000

To stop the app:
```bash
docker compose down
```

To reset the app and clear all data:
```bash
docker compose down -v
docker system prune -f
```

## Interacting with the database

You can interact with the MySQL database via the Docker container:
```bash
sudo docker compose up -d
sudo docker compose exec db mysql -u root -pyourpassword student_portal
```

```sql
SHOW TABLES;
SELECT * FROM students;
```

## Test Credentials

You can register your own account upon entering the portal to further explore its features.

*Note*: Registering for the event automatically creates an account with the associated email.

Good luck and have fun!