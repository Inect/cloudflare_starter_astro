# Cloudflare D1 Auth Starter

A starter template for building a web application with **Astro**, **Cloudflare D1**, and **Better Auth**.

## Features
- **Authentication**: Email/Password and Google OAuth via [Better Auth](https://better-auth.com).
- **Database**: Serverless SQL with Cloudflare D1.
- **Framework**: Astro 5.0 with React integration.
- **Deployment**: Ready for Cloudflare Pages/Workers.

## Setup Guide

### 1. Prerequisites
- Node.js installed.
- Cloudflare account.
- Google Cloud Console project (for OAuth).

### 2. Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### 3. Database Setup (Cloudflare D1)
1. **Create a D1 Database**:
   ```bash
   npx wrangler d1 create cloudflare-starter-db
   ```
   *Copy the `database_id` from the output.*

2. **Update `wrangler.toml`**:
   Replace `INSERT_YOUR_DATABASE_ID_HERE` with your actual database ID.

3. **Apply Schema**:
   Run the schema migration for local development:
   ```bash
   npx wrangler d1 execute cloudflare-starter-db --local --file=./schema.sql
   ```
   *For production deployment, remove `--local`.*

### 4. Application Secrets
1. **Create `.dev.vars`** file in the root directory for local secrets:
   ```env
   BETTER_AUTH_SECRET=your_random_secret_string_here
   BETTER_AUTH_URL=http://localhost:4321
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```
   > You can generate a random secret with `openssl rand -hex 32`.

2. **Add Secrets to Cloudflare** (for production):
   ```bash
   npx wrangler pages secret put BETTER_AUTH_SECRET
   npx wrangler pages secret put GOOGLE_CLIENT_ID
   npx wrangler pages secret put GOOGLE_CLIENT_SECRET
   ```

### 5. Running Locally
Start the development server:
```bash
npm run dev
```
Visit `http://localhost:4321`.

### 6. Deployment
Deploy to Cloudflare Pages:
```bash
npm run deploy
# or simply push to GitHub if connected to Cloudflare Pages
```
**Note**: Ensure your Cloudflare Pages project settings have the D1 database bound to the `DB` variable.

## Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. Configure OAuth Consent Screen (External).
4. Create Credentials > OAuth Client ID (Web Application).
5. **Authorized JS Origins**: `http://localhost:4321` (and your production URL).
6. **Authorized Redirect URIs**: `http://localhost:4321/api/auth/callback/google` (and your production URL appended with `/api/auth/callback/google`).
