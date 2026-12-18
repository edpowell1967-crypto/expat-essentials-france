# Expat Essentials France

A web application for Americans living in France to find familiar U.S. products, understand French equivalents, and browse practical shopping recommendations.

## Live application and project links

- **Frontend:** https://expat-essentials-frontend-184092474603.europe-west9.run.app
- **Backend health:** https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health
- **Products through frontend proxy:** https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products
- **Source code:** https://github.com/edpowell1967-crypto/expat-essentials-france
- **GitHub Actions:** https://github.com/edpowell1967-crypto/expat-essentials-france/actions
- **Deployment pull request:** https://github.com/edpowell1967-crypto/expat-essentials-france/pull/12 (merged)
- **Jira board:** [[INSERT VERIFIED JIRA PROJECT OR BOARD URL](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiZmEyODk1MTdjY2U4NDI1NzliYzgwNzZjYWZlMjk2YzYiLCJwIjoiaiJ9)]
- **Confluence project overview:** [[INSERT VERIFIED CONFLUENCE URL](https://edpowell1967.atlassian.net/wiki/x/YoAC)]

> Verify that the Jira and Confluence links are accessible to the instructor. Invitations alone do not establish public viewing access.

## Project purpose and MVP

People moving from the United States to France may not recognize local product names or know which French items can substitute for products they used at home. Expat Essentials France provides a searchable, approachable reference.

The current MVP supports:

- Browsing American products, descriptions, and categories.
- Finding suggested French alternatives and practical notes.
- Viewing the catalog through a React frontend backed by an Express API.
- Accessing the deployed application in Google Cloud.

### Verified sample catalog

| American product | French alternative | Category |
| --- | --- | --- |
| Peanut butter | Beurre de cacahuètes | Food |
| Ranch dressing | Sauce salade au yaourt | Food |
| Baking soda | Bicarbonate de soude | Household |
| Paper towels | Essuie-tout | Household |
| Cotton swabs | Coton-tiges | Personal Care |

On the deployed frontend's `/api/products` endpoint, all five sample products were returned successfully. The sample catalog covers three categories. The API response alone does not independently establish the database source of each record.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite |
| Web serving and API proxy | Nginx |
| Backend | Node.js, Express |
| Data | PostgreSQL; Google Cloud SQL integration configured |
| Local containers | Docker, Docker Compose |
| Container registry | Google Artifact Registry |
| Cloud hosting | Google Cloud Run (`europe-west9`) |
| Automation | GitHub Actions |
| Cloud authentication | Workload Identity Federation |
| Development assistance | Microsoft Copilot |

### High-level architecture

1. A browser requests the React application from the **frontend Cloud Run service**.
2. Nginx serves the frontend and proxies requests under `/api/` to the **backend Cloud Run service**.
3. Express handles health and product API requests and is configured for PostgreSQL access.
4. Google Artifact Registry stores container images used by Cloud Run.
5. GitHub Actions builds, checks, and deploys images after updates to `main`.

## Production deployment

**Google Cloud project:** `expat-essentials-france`  
**Region:** `europe-west9`  
**Services:** `expat-essentials-frontend`, `expat-essentials-backend`

### Latest verified production revisions

| Service | Ready revision | Traffic |
| --- | --- | --- |
| Backend | `expat-essentials-backend-00003-sr5` | 100% |
| Frontend | `expat-essentials-frontend-00005-7cj` | 100% |

The Cloud Run service listing identified `github-actions-deployer@expat-essentials-france.iam.gserviceaccount.com` as the deployer for both services, with deployment timestamps of **December 18, 2026, 10:03:39 UTC** (backend) and **10:03:49 UTC** (frontend). Revision identifiers are a verified snapshot and will change with future deployments.

### Production API checks

Run in Windows PowerShell:

```powershell
Invoke-RestMethod -Uri "https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products" -Method Get
```

The two health endpoints previously returned `Expat Essentials France backend is running.` The products endpoint returned the five catalog entries above.

## CI/CD with GitHub Actions

Workflow: `.github/workflows/ci.yml`

### Continuous integration

On pull requests and pushes to `main`, the `checks` job:

1. Checks out the repository and sets up Node.js 22.
2. Installs frontend dependencies, runs lint, and builds the React frontend.
3. Installs backend dependencies, runs unit tests, and checks JavaScript syntax.
4. Builds frontend and backend Docker images.

### Continuous deployment

On a push to `main`, the `deploy` job runs **only after `checks` succeeds**. It:

1. Authenticates to Google Cloud using GitHub OIDC and Workload Identity Federation, without a stored long-lived service account key.
2. Builds and pushes both container images to Artifact Registry, tagged with the Git commit SHA.
3. Captures the previously serving backend and frontend revisions.
4. Deploys both Cloud Run services.
5. Checks the backend `/api/health` endpoint and the frontend's proxied `/api/health` endpoint with retries.
6. Attempts to restore the prior revisions if a deployment or health-check step fails.

Deployment concurrency is configured to avoid overlapping production deployment jobs. **Both CI and deployment jobs were reported green following the merge of Pull Request #12.** The Cloud Run service listing also confirmed the GitHub Actions deployer identity.

### Rollback limitation

Automatic rollback logic is **configured but has not been failure-tested**. It is a basic traffic-restoration mechanism, not a zero-downtime staged rollout. If rollback is triggered, confirm both service revisions and repeat the API health checks. A failure-injection or controlled rollback test remains future validation work.

## Run locally

Prerequisites: Docker Desktop and the required local environment configuration. From the repository root:

```powershell
docker compose config
docker compose up --build -d
docker compose ps
```

Use the ports specified in `docker-compose.yml` for the local frontend and API. To stop the stack:

```powershell
docker compose down
```

Do not commit `.env` files, passwords, service account keys, or other secrets.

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

**Completed and verified:** Public frontend/backend deployments, sample product API, automated checks, automatic deployment after merge, and production health checks.

**Configured but not independently validated:** Failure-triggered rollback behavior; complete end-to-end database provenance from the API output alone.

**Potential next improvements:**

- Test rollback safely and document recovery results.
- Add deeper database and API integration checks.
- Verify instructor access to Jira and Confluence.
- Consider community product suggestions, moderation, reviews, and optional user accounts in later releases.
- Review operational costs, monitoring, and database backup arrangements.

## AI usage

GitHub Copilot, Gemini AI, Microsoft CoPilot were used to support planning, coding guidance, troubleshooting, documentation, and test development. Generated suggestions were reviewed and tested before use. No end-user AI feature is claimed as part of this MVP.
