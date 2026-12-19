# Expat Essentials France

## 1. Project Overview

Expat Essentials France is a web application that helps Americans living in France find familiar American products and French alternatives. It is a small, searchable guide for everyday shopping.

I chose this project because I know how unfamiliar shopping can feel after moving to another country. Product names, ingredients, and everyday household items are not always easy to recognize. I wanted to build a simple place where someone can look up a familiar product and see a French option.

The deployed catalog currently includes peanut butter, ranch dressing, baking soda, paper towels, and cotton swabs across Food, Household, and Personal Care.

## 2. Features

The current application includes:

- American product names and descriptions.
- French alternatives with short notes.
- Product categories and category filtering.
- Search by American product name.
- A message and reset action when a search has no matches.
- Loading, API error, and empty-catalog states.
- A retry button after an API request fails.
- A responsive layout that was checked at 320px and 390px widths.

### Verified sample catalog

| American product | French alternative | Category |
| --- | --- | --- |
| Peanut butter | Beurre de cacahuètes | Food |
| Ranch dressing | Sauce salade au yaourt | Food |
| Baking soda | Bicarbonate de soude | Household |
| Paper towels | Essuie-tout | Household |
| Cotton swabs | Coton-tiges | Personal Care |

The first React homepage commit already contained a sample catalog, search, and category filtering. The project history then shows the React-to-API connection, PostgreSQL, Docker, and the first GitHub Actions workflow being added on December 9–10, 2026. Later commits added frontend retry behavior and automated tests, the PostgreSQL readiness endpoint and deployment check, and rollback traffic verification. The retry feature and most recent tests were added in December 2026.

The early MVP planning document proposed user registration and login, product details, Amazon affiliate links, and MongoDB. Those are not part of the current application. The delivered database is PostgreSQL, and the current application is a read-only product guide rather than an account or review system. Git commit dates show the order of work, but do not prove which Jira sprint each feature belonged to.

## 3. Technology Stack

| Technology | How I use it |
| --- | --- |
| React | Builds the product browsing interface and updates it when someone searches or filters. |
| Vite | Runs the frontend during development and creates the production build. |
| Node.js | Runs the Express backend and JavaScript tooling. |
| Express | Provides the product, category, alternative, health, and readiness API routes. |
| PostgreSQL | Stores structured product, category, and French alternative data. |
| Docker | Packages the frontend and backend and provides a repeatable local setup. |
| Nginx | Serves the built frontend and forwards `/api/` requests to the backend. |
| Google Cloud Run | Runs the deployed frontend and backend containers. |
| Google Cloud SQL | Hosts the production PostgreSQL database. |
| Google Artifact Registry | Stores the container images used for deployment. |
| GitHub | Stores the project source, branches, commits, and pull requests. |
| GitHub Actions | Runs checks and deploys the application after qualifying changes to `main`. |
| Workload Identity Federation | Lets GitHub Actions authenticate to Google Cloud without a stored service-account key. |
| Jira | Intended for organizing project work into stories, tasks, and sprints. |
| Confluence | Intended for project notes and supporting documentation. |
| GitHub Copilot | Assisted me with code review, tests, troubleshooting, and deployment workflow changes in Visual Studio Code. |

## 4. Application Architecture

The request path is:

1. A user opens the application in a browser.
2. Nginx serves the React files built by Vite.
3. When the browser requests `/api/products`, `/api/categories`, or `/api/alternatives`, Nginx forwards the request to Express.
4. Express uses the PostgreSQL connection pool to read the requested data.
5. Express returns JSON, and React displays the results.

For local Docker Compose use, Nginx sends API requests to the Compose service named `backend`. The Cloud Run Nginx configuration sends them to the deployed backend service. Cloud Run runs the frontend and backend as separate services. Google Cloud SQL provides the production PostgreSQL database. Database connection values are supplied through runtime environment configuration rather than written into application source code.

## 5. Local Development

### Requirements

- Git
- Node.js 22 and npm
- Docker Desktop with Docker Compose

The local database runs in Docker, so a separate PostgreSQL installation is not needed.

### Get the source and configure the database

In PowerShell, clone the repository and move into it:

```powershell
git clone https://github.com/edpowell1967-crypto/expat-essentials-france.git
Set-Location expat-essentials-france
```

Create a local environment file from the example. Open `.env` and set a local-only password before starting the database. Do not commit `.env`.

```powershell
Copy-Item .env.example .env
```

The Compose file uses an external named volume. Create it once, then start the database service:

```powershell
docker volume create expat-essentials-france_postgres_data
docker compose up -d db
```

### Install and start the backend

Open a terminal at the repository root and run:

```powershell
Set-Location backend
npm ci
npm start
```

The backend reads `../.env` and listens on port `3001`.

### Install and start the frontend

Open a second terminal at the repository root and run:

```powershell
Set-Location frontend
npm ci
npm run dev
```

Open the local frontend at <http://localhost:5173>. Vite forwards its `/api/` requests to the backend on port `3001`.

## 6. Docker Containerization

There is **no root-level `Dockerfile`**. The project has separate Dockerfiles at `frontend/Dockerfile` and `backend/Dockerfile`; `docker-compose.yml` builds and connects these services with PostgreSQL.

After creating `.env` and the external database volume as described above, start the full application from the repository root:

```powershell
Copy-Item .env.example .env
# Edit .env and replace the placeholder password with a local password.
docker volume create expat-essentials-france_postgres_data
docker compose config
docker compose up --build -d
docker compose ps
```

Open the Docker Compose frontend at <http://localhost:8080>. To stop the containers:

```powershell
docker compose down
```

The named database volume is external, so `docker compose down` does not remove it. Docker Compose runs PostgreSQL 16 and seeds the local catalog from `database/init.sql`. The frontend image builds the React app and then serves the built files with Nginx. The backend image runs the Express server on Node.js.

## 7. Google Cloud Deployment

The application is deployed as separate frontend and backend services on Google Cloud Run. The images are stored in Google Artifact Registry, and the production PostgreSQL database is hosted by Google Cloud SQL.

- **Google Cloud project:** `expat-essentials-france`
- **Region:** `europe-west9`
- **Cloud Run services:** `expat-essentials-frontend`, `expat-essentials-backend`

The latest visible `main` workflow run recorded in the target branch README deployed successfully on December 18, 2026, at 10:31 UTC (commit `5f6c037`). Revision identifiers can change with later deployments. The backend reads database settings from environment variables. Cloud SQL connection settings are managed in Google Cloud and are not documented in the repository; no credentials are included here. The production `/api/ready` endpoint has returned `{"status":"ready","database":"connected"}`, confirming that the backend could query its configured database at the time it was checked.

### Production API checks

Run these checks in Windows PowerShell:

```powershell
Invoke-RestMethod -Uri "https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-backend-184092474603.europe-west9.run.app/api/ready" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/health" -Method Get
Invoke-RestMethod -Uri "https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products" -Method Get
```

The health routes check that Express is responding. The readiness route checks the database connection, and the frontend-proxied products route exercises the product query path. In the December 18, 2026 production check, backend and frontend-proxied `/api/health` returned HTTP 200, and the frontend-proxied `/api/products` returned five records. These checks are point-in-time results, not an uptime guarantee.

## 8. Automated Testing

The frontend uses Vitest and React Testing Library. Its 13 tests cover loading the API data, displaying alternatives, empty product results, category filtering, product search and reset, HTTP and network errors, invalid product data, retry success and failure, and cancelling requests when the app unmounts. Frontend API requests are mocked, so these tests do not need a running backend or database.

The backend uses Node's built-in test runner. Its 7 tests cover the health and readiness endpoints, successful and failed readiness queries, product/category/alternative routes, and a product database error. Database queries are mocked in these tests.

I last ran both test suites while preparing this README:

```powershell
Set-Location frontend
npm test
npm run lint
npm run build
```

```powershell
Set-Location backend
npm test
```

The latest results were 13 frontend tests passing and 7 backend tests passing. Frontend linting and the production build also passed.

## 9. CI/CD Pipeline

The workflow is [`.github/workflows/ci.yml`](.github/workflows/ci.yml). It runs for pull requests targeting `main` and pushes to `main`.

The `checks` job installs dependencies, lints the frontend, runs the frontend and backend tests, builds the frontend, checks backend JavaScript syntax, and builds both Docker images. The `deploy` job depends on successful completion of `checks` and only runs for a push to `main`.

The Docker steps build images but do not start the containers or run browser end-to-end tests.

For deployment, GitHub Actions authenticates to Google Cloud using Workload Identity Federation instead of a stored service account key. It pushes SHA-tagged frontend and backend images to Artifact Registry and deploys them to Cloud Run. Deployment concurrency is configured so that a new deployment does not cancel one already running.

After deployment, the workflow checks backend `/api/health`, backend `/api/ready` (including HTTP 200 and the expected JSON fields), and `/api/health` through the frontend Nginx proxy. Failed checks have bounded retries and trigger the rollback handler. That handler attempts to restore both previously active revisions and verifies that each receives 100% of traffic. The rollback logic was validated with mock scenarios; I have not intentionally caused a production failure to test an actual rollback.

The workflow does not require `/api/products` to return a specific number of records as a deployment check.

## 10. Git Workflow

I used feature branches for separate changes and merged work through pull requests. The commit history shows descriptive changes for the React homepage, API integration, PostgreSQL, Docker, automated tests, readiness checks, and rollback verification. Pull requests #17 and #18 are examples of recent merged work:

- [Pull request #17: frontend automated tests](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17)
- [Pull request #18: rollback verification](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18)

Git history confirms feature branches and merged pull requests. It does not by itself confirm reviewer approvals or map every commit to a particular Jira sprint; I need to check those records in GitHub and Jira before claiming them as evidence.

## 11. Jira and Confluence

The project is being described using these three assignment sprint themes:

- **Sprint 1: MVP Development** — product browsing, alternatives, categories, and the first working frontend/API/database flow.
- **Sprint 2: CI/CD Automation** — containerization, GitHub Actions checks, and the start of the cloud deployment workflow.
- **Sprint 3: Feature Implementation and Final Testing** — retry and error handling, automated frontend/backend tests, database readiness checks, and rollback verification.

The commit history supports this general development order, but the repository does not show which individual Jira issues were assigned to each sprint. The tracked project documents include a proposal, an MVP planning note, and Jira/Confluence link files. They do not provide verifiable sprint review or retrospective records, time logs, or a full export of user stories and tasks. Jira and Confluence links are listed in the final submission section; reviewer access should be confirmed.

## 12. How I Used AI During Development

### AI tools used

I used Microsoft Copilot (MS Copilot), GitHub Copilot, and Google Gemini AI to help complete this assignment. I used them as support for planning, writing, reviewing, and troubleshooting; they did not complete the project independently.

I used GitHub Copilot in Visual Studio Code to review existing React code, work through API loading and error handling, and add frontend retry behavior while keeping request cancellation in place.

I also used Copilot to help write frontend tests and backend readiness tests, review the Express readiness endpoint's safe error responses, inspect the GitHub Actions deployment and health-check logic, and improve rollback verification. When tests failed, I used it to help investigate the cause and adjust the test or implementation as appropriate.

I reviewed the suggested changes and checked them with the relevant tests, frontend linting and production build, and GitHub Actions results. Rollback verification used mock scenarios; I did not test a rollback by causing a production deployment failure.

The repository does not identify which code comments, if any, were generated by an AI tool.

## 13. Architecture Decisions and Lessons Learned

I used React because the product list, search, and filters need to update as users interact with the page. Vite provides a quick local development server and builds the frontend for production. I used Express for a small JSON API and PostgreSQL because products, categories, and alternatives have clear relationships.

Docker gives me a repeatable way to run the frontend, backend, and database together. Nginx serves the production frontend and proxies API requests. Cloud Run hosts the frontend and backend containers, while Cloud SQL hosts PostgreSQL. GitHub Actions runs tests and builds before allowing a deployment to proceed.

One lesson I learned is that an Express health check alone does not prove the database is available. That is why I added a separate readiness check that runs `SELECT 1`. I also learned to mock database requests for unit tests, keep credentials out of source code, and verify that rollback actually restored traffic rather than relying only on the rollback command's exit status.

## 14. Final Project Submission Links

- **GitHub repository:** <https://github.com/edpowell1967-crypto/expat-essentials-france>
- **Deployed application:** <https://expat-essentials-frontend-184092474603.europe-west9.run.app>
- **Backend health:** <https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health>
- **Products through the frontend proxy:** <https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products>
- **GitHub Actions:** <https://github.com/edpowell1967-crypto/expat-essentials-france/actions>
- **Deployment pull request:** [PR #13 (merged)](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13)
- **Jira board:** [Link from `main`](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiYjgzZjI3NDZiMDExNDJlYWE0ZTQ4YThmMzc4NGM4NmYiLCJwIjoiaiJ9) | [Direct board link](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiZjZmMTUyMjI5ZGMyNDUzM2ExZWExZTU5MjhiMTRhZmIiLCJwIjoiaiJ9)
- **Confluence:** [Project overview from `main`](https://edpowell1967.atlassian.net/wiki/x/YoAC) | [Confluence space overview](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/overview)

## Final Project Requirements and How They Were Met

| Requirement | Points | How I Met the Requirement | Evidence | Status |
| --- | ---: | --- | --- | --- |
| Application | 50 | The deployed app provides the product guide, search, category filtering, French alternatives, empty and error states, and retry. The responsive layout and retry/error states are enhancements beyond the original catalogue. Product database access uses environment variables rather than credentials in source. The instructor should still assess whether the UI is professional and the code meets the course's clean-code standard. | [`frontend/src/App.jsx`](frontend/src/App.jsx), [`frontend/src/App.css`](frontend/src/App.css), [`backend/server.js`](backend/server.js), [`backend/db.js`](backend/db.js), [`frontend/src/App.test.jsx`](frontend/src/App.test.jsx) | Needs verification |
| CI/CD | 30 | GitHub Actions runs tests for pushes and pull requests to `main`; deployment waits for the checks job and runs on pushes to `main`. The workflow includes health/readiness checks and failure handling. Rollback verification was exercised with mock scenarios, not a production failure. | [`.github/workflows/ci.yml`](.github/workflows/ci.yml), [PR #17](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17), [PR #18](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18) | Complete |
| Containerization | 20 | The frontend and backend have Dockerfiles and Compose builds the three-service local stack. Environment variables are configured with `.env` and `.env.example`, and Docker instructions are included above. There is no root-level Dockerfile. Cross-platform operation has not been separately tested. | [`frontend/Dockerfile`](frontend/Dockerfile), [`backend/Dockerfile`](backend/Dockerfile), [`docker-compose.yml`](docker-compose.yml), [`.env.example`](.env.example) | Needs verification |
| Cloud Deployment | 25 | The public Cloud Run frontend and production API have been verified, including database readiness and product responses. Production service settings are managed in Google Cloud. Long-term availability or uptime has not been established by the repository evidence. | [Live application](https://expat-essentials-frontend-184092474603.europe-west9.run.app), [workflow](.github/workflows/ci.yml), `/api/health`, `/api/ready` | Needs verification |
| Git Workflow | 25 | The commit history shows feature branches, descriptive commits, and merged pull requests. The repository does not prove reviewer approvals or which commits belonged to each Jira sprint. | [PR #13](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13), [PR #17](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17), [PR #18](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18), Git history | Needs verification |
| Project Management | 25 | The assignment uses three sprint themes, but the repository does not verify Jira stories/tasks, sprint reviews, retrospectives, or time tracking. The Confluence project page requires sign-in when checked, so its contents and instructor access need confirmation. | [`docs/Project-Proposal.md`](docs/Project-Proposal.md), [`docs/JIRA_URL.md`](docs/JIRA_URL.md), [`docs/confluence_link.md`](docs/confluence_link.md) | Needs verification |
| Documentation | 25 | This README includes setup, stack, architecture, testing, and specific AI-use examples. The repository does not identify AI-generated code comments. | [`README.md`](README.md), [`docs/Project-Proposal.md`](docs/Project-Proposal.md), source files | Needs verification |
| **Total** | **200** |  |  |  |
