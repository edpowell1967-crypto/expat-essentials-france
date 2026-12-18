# Expat Essentials France

A web application for Americans living in France to find familiar U.S. products, understand French equivalents, and browse practical shopping recommendations.

## Live application and project links

- **Frontend:** https://expat-essentials-frontend-184092474603.europe-west9.run.app
- **Backend health:** https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health
- **Products through frontend proxy:** https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products
- **Source code:** https://github.com/edpowell1967-crypto/expat-essentials-france
- **GitHub Actions:** https://github.com/edpowell1967-crypto/expat-essentials-france/actions
- **Deployment pull request:** https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13 (merged)
- **Jira board:** [Expat Essentials France board](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiYjgzZjI3NDZiMDExNDJlYWE0ZTQ4YThmMzc4NGM4NmYiLCJwIjoiaiJ9)
- **Confluence project overview:** [Project Overview](https://edpowell1967.atlassian.net/wiki/x/YoAC)

> Jira and Confluence access has not been independently verified. Confirm that the intended reviewers can open these links.

## Project purpose and MVP

People moving from the United States to France may not recognize local product names or know which French items can substitute for products they used at home. Expat Essentials France provides a searchable, approachable reference.

The current MVP supports:

- Searching the catalog by American product name and filtering by category.
- Browsing product cards with descriptions, French alternatives, and practical notes.
- Loading product, category, and alternative data from the Express API, with loading, error, and empty states in the frontend.
- Accessing the deployed frontend and API on Google Cloud Run.

The current application is a public, read-only catalog. User registration, login, product submissions, reviews, and affiliate links are not implemented.

### Verified sample catalog

| American product | French alternative | Category |
| --- | --- | --- |
| Peanut butter | Beurre de cacahuètes | Food |
| Ranch dressing | Sauce salade au yaourt | Food |
| Baking soda | Bicarbonate de soude | Household |
| Paper towels | Essuie-tout | Household |
| Cotton swabs | Coton-tiges | Personal Care |

On December 18, 2026, the deployed frontend's `/api/products` endpoint returned all five sample products. In the application, this endpoint runs a PostgreSQL query through the `pg` connection pool. This verifies that the deployed query path returned data; the checked-in files do not identify the production database instance or its Cloud SQL connection settings.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite |
| Web serving and API proxy | Nginx |
| Backend | Node.js, Express |
| Data | PostgreSQL 16 locally; Node.js `pg` connection pool |
| Local containers | Docker, Docker Compose |
| Container registry | Google Artifact Registry |
| Cloud hosting | Google Cloud Run (`europe-west9`) |
| Automation | GitHub Actions |
| Cloud authentication | Workload Identity Federation |
| Development assistance | Microsoft Copilot |

### High-level architecture

1. A browser requests the React application from the **frontend Cloud Run service**.
2. Nginx serves the frontend and proxies requests under `/api/` to the **backend Cloud Run service**.
3. Express exposes health, product, category, and alternative endpoints. The data endpoints query PostgreSQL through `pg`.
4. Google Artifact Registry stores container images used by Cloud Run.
5. GitHub Actions checks code on pushes to `main` and pull requests targeting `main`, and deploys on successful pushes to `main`.

Locally, Docker Compose runs PostgreSQL 16, Express, and Nginx; `database/init.sql` creates and seeds the catalog. In Cloud Run, the frontend Nginx configuration proxies `/api/` requests to the backend service. Cloud Run's production database connection is configured outside the repository; the checked-in files do not document a Cloud SQL instance attachment or its runtime connection settings.

## Production deployment

**Google Cloud project:** `expat-essentials-france`  
**Region:** `europe-west9`  
**Services:** `expat-essentials-frontend`, `expat-essentials-backend`

The latest visible `main` workflow run deployed successfully on **December 18, 2026, at 10:31 UTC** (commit `5f6c037`). The workflow uses `github-actions-deployer@expat-essentials-france.iam.gserviceaccount.com`. Cloud Run revision identifiers change with deployments; check the Cloud Run service listing for current revision and traffic details.

### Production API checks

Run in Windows PowerShell:

```powershell
Invoke-RestMethod -Uri "https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products" -Method Get
```

On **December 18, 2026**, both health endpoints returned HTTP 200 with `Expat Essentials France backend is running.`, and the frontend-proxied products endpoint returned HTTP 200 with five records. The `/api/health` route only reports that Express is running; `/api/products` performs a PostgreSQL query and is the stronger check of the data path. These checks are a point-in-time verification, not an uptime guarantee.

## CI/CD with GitHub Actions

Workflow: `.github/workflows/ci.yml`

### Continuous integration

On pull requests and pushes to `main`, the `checks` job:

1. Checks out the repository and sets up Node.js 22.
2. Installs frontend dependencies, runs lint, and builds the React frontend.
3. Installs backend dependencies, runs five unit tests (data-route tests mock database responses), and checks backend JavaScript syntax.
4. Builds frontend and backend Docker images. These are image-build checks; they do not start the containers or run browser end-to-end tests.

### Continuous deployment

On a push to `main`, the `deploy` job runs **only after `checks` succeeds**. It:

1. Authenticates to Google Cloud using GitHub OIDC and Workload Identity Federation, without a stored long-lived service account key.
2. Builds and pushes both container images to Artifact Registry, tagged with the Git commit SHA.
3. Captures the previously serving backend and frontend revisions.
4. Deploys both Cloud Run services.
5. Checks the backend `/api/health` endpoint and the frontend's proxied `/api/health` endpoint with retries.
6. Attempts to restore the prior revisions if a deployment or health-check step fails.

Deployment concurrency is configured to avoid overlapping production deployment jobs. The latest visible `main` run completed successfully on December 18, 2026, with both the checks and deployment jobs green. The Cloud Run deployment uses the GitHub Actions deployer identity shown above.

### Rollback limitation

On a deployment or health-check error, the workflow attempts to restore 100% traffic to the previously serving backend and frontend revisions. This is a traffic-restoration attempt, not a staged rollout: the rollback commands suppress their own errors and the workflow does not run health checks after rollback. Automatic rollback logic is **configured but has not been failure-tested**, so recovery is not guaranteed. Verify both revisions and repeat the API checks after any rollback.

## Run locally

Prerequisites: Docker Desktop. In Windows PowerShell, from the repository root:

```powershell
Copy-Item .env.example .env
# Edit .env and replace the placeholder password with a local password.
docker volume create expat-essentials-france_postgres_data
docker compose config
docker compose up --build -d
docker compose ps
```

Compose expects the named PostgreSQL volume to exist because it is declared as external. The frontend is available at `http://localhost:8080`; API requests are proxied under `http://localhost:8080/api/`. To stop the stack:

```powershell
docker compose down
```

Do not commit `.env` files, passwords, service account keys, or other secrets. The checked-in `.env.example` contains placeholder local settings only.

## Agile planning and assignment evidence

The project has been organized using Jira and Confluence. The planning records should include epics, user stories, acceptance criteria, sprint work, and a future backlog. Keep those records aligned with the features actually implemented.

Suggested submission evidence:

- GitHub Actions run showing green **checks** and **deploy** jobs on `main`.
- Cloud Run service listing showing both services and the GitHub Actions deployer.
- Cloud Run revision/traffic output showing 100% traffic to the latest ready revisions.
- Successful `/api/health` responses from backend and frontend proxy.
- `/api/products` output showing five products and French alternatives.
- Screenshot of the live frontend.
- Jira sprint board and Confluence overview links, after access verification.

## Current status and future backlog

**Implemented:** Public catalog browsing, product-name search, category filtering, French alternatives and notes, Express API endpoints, PostgreSQL-backed product queries, Docker Compose configuration, and GitHub Actions CI/CD.

**Verified on December 18, 2026:** The backend and frontend-proxied health endpoints returned HTTP 200; the frontend-proxied products endpoint returned five records. The latest visible `main` workflow run completed its checks and Cloud Run deployment successfully.

**Not implemented or not demonstrated:** User accounts, login, submissions, ratings/reviews, and affiliate links are not in the current app. 

**Potential next improvements:**

- Test rollback safely and document recovery results.
- Add deeper database and API integration checks.
- Verify instructor access to Jira and Confluence.
- Consider community product suggestions, moderation, reviews, and optional user accounts in later releases.
- Review operational costs, monitoring, and database backup arrangements.


## AI usage

Project notes report using GitHub Copilot, Gemini AI, and Microsoft Copilot for planning, coding guidance, troubleshooting, documentation, and test development. They do not attribute particular prompts or code sections to a specific tool; no code comments identify AI-generated sections. Generated suggestions were reviewed before use. No end-user AI feature is part of this MVP.
