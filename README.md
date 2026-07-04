# ShopVerse

Production-grade e-commerce portfolio project built with **Laravel 12**, **PHP 8.4**, **Vue 3**, and **MySQL**. Designed to demonstrate senior-level full-stack practices for job interviews, with a **static demo deployable to GitHub Pages**.

## Architecture

```
shopverse/
├── backend/          # Laravel 12 REST API
├── frontend/         # Vue 3 SPA (GitHub Pages target)
├── docker-compose.yml
└── .github/workflows/
```

### Why a monorepo?

- **Interview value**: Reviewers can inspect both API design and frontend architecture in one repository.
- **Independent deployment**: The Vue app ships to GitHub Pages while the Laravel API can run on any PHP host.
- **Demo mode**: GitHub Pages cannot execute PHP, so the frontend supports a static demo layer that mirrors the API contract.

### Backend design decisions

| Pattern | Purpose |
|---------|---------|
| Service Layer | Keeps business logic out of controllers |
| Repository Pattern | Abstracts data access behind contracts |
| Form Requests | Centralized validation (added per feature) |
| API Resources | Consistent JSON transformation |
| Policies | Authorization rules per model |
| Events & Queues | Async workflows (orders, notifications) |
| `ApiResponse` trait | Uniform API envelope across endpoints |

### Frontend design decisions

| Choice | Purpose |
|--------|---------|
| Pinia | Typed, modular state management |
| Axios interceptors | Token injection and global error handling |
| Tailwind CSS v4 | Utility-first styling with dark mode |
| Demo API layer | GitHub Pages works without a live backend |
| Reusable UI components | `AppButton`, `AppInput`, `AppCard`, etc. |

## Tech Stack

**Backend:** Laravel 12, PHP 8.4, MySQL, Sanctum, Queues, Cache, Notifications

**Frontend:** Vue 3, TypeScript, Vite, Vue Router, Pinia, Axios, TailwindCSS

## Local Development

### Prerequisites

- PHP 8.4+ and Composer
- Node.js 20+
- MySQL 8+ (or use Docker)

### Backend

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

API base URL: `http://localhost:8000/api/v1`

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### MySQL with Docker

```bash
docker compose up -d
```

Update `backend/.env`:

```
DB_PASSWORD=secret
```

## GitHub Pages Deployment

Your live URL (repo `test2`):

**https://nightpgmr.github.io/test2/**

### One-time setup on GitHub

1. Open [github.com/nightpgmr/test2/settings/pages](https://github.com/nightpgmr/test2/settings/pages)
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Push to `main` — the workflow builds and deploys automatically

### Manual deploy trigger

1. Open [github.com/nightpgmr/test2/actions](https://github.com/nightpgmr/test2/actions)
2. Select **Deploy DoctorPlus to GitHub Pages**
3. Click **Run workflow**

The workflow sets `VITE_BASE_PATH=/<repo-name>/` and `VITE_DEMO_MODE=true` so the demo works without a PHP backend.

## Feature Roadmap

Features are built **one at a time** in production-ready increments:

- [x] **Feature 1**: Project foundation & scaffolding
- [ ] **Feature 2**: Authentication (Sanctum + roles)
- [ ] **Feature 3**: Categories CRUD
- [ ] **Feature 4**: Brands CRUD
- [ ] **Feature 5**: Products CRUD + gallery
- [ ] **Feature 6**: Search & filtering
- [ ] **Feature 7**: Wishlist
- [ ] **Feature 8**: Shopping cart
- [ ] **Feature 9**: Checkout & orders
- [ ] **Feature 10**: Coupons
- [ ] **Feature 11**: Reviews
- [ ] **Feature 12**: User dashboard
- [ ] **Feature 13**: Admin dashboard + statistics
- [ ] **Feature 14**: Notifications
- [ ] **Feature 15**: Settings page

## License

MIT
