# Rêve Sucré

Rêve Sucré is a French-language foundation for a custom cake business in Lully, Fribourg. The repository currently contains a public website, a customer inquiry form, and a small Django REST API that records inquiries. It is not yet a complete business-management system.

## Technology

- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router, React Hook Form, and Zod.
- Backend: Django, Django REST Framework, and PostgreSQL.
- Tests: Vitest and React Testing Library; pytest and pytest-django.
- Local environment: Docker Compose.

## Run locally

Copy `.env.example` to `.env`, then start the services:

```sh
docker compose up --build
```

Open <http://localhost:5173>. The public inquiry endpoint is `POST /api/inquiries/`; submitted inquiries are visible to an authenticated administrator at <http://localhost:8000/admin/>.

Create the first administrator in another terminal:

```sh
docker compose exec backend python manage.py createsuperuser
```

The Compose setup and Django development server are for local development only. Do not expose them to the public internet.

## Tests and checks

```sh
cd frontend
npm ci
npm test
npm run build
npm run lint
cd ..
python -m pip install -r backend/requirements/dev.txt
DJANGO_DEBUG=true pytest
```

The backend uses SQLite when `DB_HOST` is unset, which keeps its tests self-contained. Docker Compose configures PostgreSQL for local application use.

## Configuration and launch preparation

Set `DJANGO_DEBUG=false` and provide a strong `DJANGO_SECRET_KEY` outside development. Configure allowed hosts, HTTPS, a managed PostgreSQL database, backups, and shared rate-limit storage before deployment. The local Compose file intentionally uses Django's development server and local-only fallback credentials.

The privacy page identifies business details that still require confirmation. Before launch, the business owner must provide verified contact details, retention and deletion procedures, and have the privacy notice and commercial terms professionally reviewed under applicable Swiss law. No customer testimonials, current prices, or contact details have been invented.

## Current scope

The inquiry workflow validates the required project details, records privacy consent and its timestamp, assigns a reference, starts each request in a non-acceptance status, and applies anonymous API throttling. It does not send email or accept projects automatically. Image uploads, quotations, orders, production scheduling, recipes, inventory, delivery, finance, and AI features remain future work.
