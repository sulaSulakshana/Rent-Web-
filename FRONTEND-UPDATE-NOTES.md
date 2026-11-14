# Rent.lk Frontend Update Notes

This package contains a presentation-layer refresh for the Rent.lk application.

## What was updated
- Refreshed the public Gallery, Contact, Blog, Blog Article, Booking, FAQ and Service Details screens.
- Refined the legal information page headers.
- Standardized the public website to a light visual theme.
- Added subtle motion, hover and form-focus styling.
- Refined the admin dashboard shell styling while preserving its existing navigation and actions.

## What was intentionally preserved
- Prisma schema and migrations.
- Database query modules and data models.
- API routes and server actions.
- Supabase authentication and admin authorization.
- Booking and inquiry processing logic.
- CMS content fields and existing route paths.

## Setup
1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local`.
3. Add your own database and Supabase values.
4. Run `npm run typecheck`.
5. Run `npm run build`.

The original `.env` and `.env.local` files were intentionally excluded from this package. Add your own secrets locally.
