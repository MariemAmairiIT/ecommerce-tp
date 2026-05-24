# Repository Guidelines

## Project Overview

Laravel 12 e-commerce application (TP/academic project) using the **Inertia.js + React** stack. The backend is Laravel with SQLite, and the frontend is React 18 with Tailwind CSS, served through Vite. Authentication is provided by Laravel Breeze.

## Project Structure & Module Organization

- **Backend (PHP/Laravel):** `app/Http/Controllers/`, `app/Models/`, `routes/web.php`, `routes/auth.php`
- **Frontend (React/JSX):** `resources/js/Pages/` (Inertia page components), `resources/js/Layouts/`, `resources/js/Components/`
- **Database:** SQLite (`database/database.sqlite`); migrations in `database/migrations/`

Core domain models: `Category`, `Product` (belongs to Category), `Order` (belongs to User, has many OrderItems), `OrderItem`.

Controllers for the e-commerce domain — `CategoryController`, `ProductController`, `CartController`, `OrderController` — are scaffolded but not yet implemented.

The `home.blade.php` view in `resources/views/` is the only Blade file; all other pages are Inertia React components. Ziggy is used to expose Laravel named routes to the frontend.

## Build, Test, and Development Commands

**Initial setup:**
```bash
composer run setup
```

**Start all dev servers (Laravel + Vite + queue + logs):**
```bash
composer run dev
```

**Frontend only:**
```bash
npm run dev      # Vite dev server
npm run build    # Production build
npm run lint     # ESLint with auto-fix (resources/js)
```

**Run all tests:**
```bash
composer run test
# or
php artisan test
```

**Run a single test file:**
```bash
php artisan test tests/Feature/ExampleTest.php
```

**Database migrations:**
```bash
php artisan migrate
```

## Coding Style & Naming Conventions

**PHP:** Laravel Pint is available (`vendor/bin/pint`). Follow PSR-4 autoloading — `App\` maps to `app/`, `Tests\` to `tests/`.

**JavaScript/JSX:**
- ESLint with `eslint:recommended`, `plugin:react/recommended`, `plugin:react-hooks/recommended`, and `plugin:prettier/recommended`
- Prettier enforces **single quotes** (`singleQuote: true`), auto-organizes imports (`prettier-plugin-organize-imports`), and sorts Tailwind classes (`prettier-plugin-tailwindcss`)
- `react/react-in-jsx-scope` and `react/prop-types` are disabled — no need to import React or declare PropTypes

## Testing Guidelines

- Framework: **Pest** (`pestphp/pest`) with `pestphp/pest-plugin-laravel`
- Test suites: `tests/Unit/` and `tests/Feature/`
- Tests run against **SQLite in-memory** (`DB_DATABASE=:memory:`) — no separate test database needed
- Setup file: `tests/Pest.php`

## Notes

- No git history exists yet (fresh repo on `master` branch with no commits)
- The `.env` file must exist before running; `composer run setup` handles this automatically from `.env.example`
