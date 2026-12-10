# Expat Essentials France

**Helping Americans in France find familiar products and French alternatives.**

**Author:** Wayne Ed Powell  
**Project:** College capstone web application  
**Status:** MVP in development

## About the Project

Living in France, I have found that some everyday American products are hard to find. Expat Essentials France will help people search for familiar products, find French substitutes, and share useful recommendations in one place.

## Who It Helps

- Americans living in France
- International students and military families
- People moving to France

## Main Features

1. Search for American products.
2. Find suggested French alternatives.
3. Browse products by category.
4. Submit recommendations or corrections for review.

**Keeping information current:** Users will be able to suggest changes. An administrator will review updates before publishing. **No Amazon API connection is planned for the MVP.**

## Technology Stack

| Purpose | Technology |
| --- | --- |
| Frontend | React |
| Backend | Node.js and Express |
| Database | PostgreSQL |
| Containers | Docker and Docker Compose |
| Version control | Git and GitHub |
| CI/CD | GitHub Actions |
| Hosting | Google Cloud Run |
| AI coding help | GitHub Copilot |
| Task tracking | Jira |
| Documentation | Confluence |

The project uses open-source technologies where practical, with Google Cloud required for deployment.

## MVP Checklist

- [x] Choose the project idea and technology stack
- [x] Create the GitHub repository
- [ ] Build the homepage and product search
- [ ] Create the backend and database
- [ ] Add sample products and French alternatives
- [ ] Run the app with Docker Compose
- [ ] Add tests and a GitHub Actions workflow
- [ ] Attempt Google Cloud deployment
- [ ] Update Jira, Confluence, and this README

## Project Folders

- `frontend/` - Website pages
- `backend/` - API code
- `docs/` - Project notes
- `database/` - PostgreSQL initialization SQL
- `docker-compose.yml` - Local PostgreSQL container setup
- `.github/workflows/` - Planned automation files

## Run with Docker Compose

1. Install Docker Desktop and make sure it is running.
2. If `.env` does not exist, copy `.env.example` to `.env` and set a local database password.
3. From the project root, run `docker compose up --build -d`.
4. Open the website at [http://localhost:8080](http://localhost:8080).
5. Check service status with `docker compose ps`.

The frontend is served by Nginx, which forwards `/api` requests to Express.
Express waits for PostgreSQL to pass its health check before it starts. The API
is available through the frontend at `http://localhost:8080/api`; Express listens
on port `3001` inside the Compose network. PostgreSQL remains available at
`localhost:5432` for local development tools.

Compose reuses the existing external database volume
`expat-essentials-france_postgres_data`, preserving its tables and data. It will
report an error rather than create a replacement if that volume is missing. To
stop the services without deleting database data, run `docker compose down`.
Do not add `-v` to that command, because it removes Docker volumes.

## GitHub Workflow

New features will be developed on separate branches, committed with clear messages, and merged into `main` through pull requests.

Example branch: `feature/product-search`  
Example commit: `Add product search page`

## AI Development

GitHub Copilot will help with code, tests, debugging, and Docker configuration. I will review and test AI-generated code. Actual AI use and results will be recorded as development progresses.

## Testing and Deployment

I plan to test the frontend, API, database, and Docker setup. GitHub Actions will run automated checks. I will attempt deployment to Google Cloud Run and record the result, including any errors.

**Google Cloud URL:** Pending

## Project Links

- [GitHub repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- **Jira project:** Add public link
- **Confluence space:** Add public link
- **Google Cloud app:** Add deployment link

## Future Ideas

After the MVP, I may add user accounts, ratings, shopping guides, and optional affiliate links. These are not required for the first version.
