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
- Search by American product name, French alternative, category, product description, and alternative notes.
- Case-insensitive search with leading and trailing whitespace ignored.
- A message and reset action when a search has no matches.
- Loading, API error, and empty-catalog states.
- A retry button after an API request fails.
- A responsive layout that was checked at 320px and 390px widths.
- An anonymous Product Suggestions form with required product/category fields, optional French alternative/location/comments, server-side validation, success/error feedback, and a pending database status.
- No public API route for reading submitted suggestions.

### Verified sample catalog

| American product | French alternative | Category |
| --- | --- | --- |
| Peanut butter | Beurre de cacahuètes | Food |
| Ranch dressing | Sauce salade au yaourt | Food |
| Baking soda | Bicarbonate de soude | Household |
| Paper towels | Essuie-tout | Household |
| Cotton swabs | Coton-tiges | Personal Care |

The first React homepage commit already contained a sample catalog, search, and category filtering. The project history then shows the React-to-API connection, PostgreSQL, Docker, and the first GitHub Actions workflow being added on December 9–10, 2026. Later changes added frontend retry behavior and automated tests, PostgreSQL readiness and deployment checks, rollback traffic verification, expanded search, and Product Suggestions. See [PR #21](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21), [PR #22](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22), [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23), and [PR #24](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24).

The early MVP planning document proposed user registration and login, product details, Amazon affiliate links, and MongoDB. Those are not part of the current application. The delivered database is PostgreSQL. The product catalog is publicly readable, while suggestions can be submitted but are not publicly listed. Git commit dates show the order of work, but Jira epic and issue records are used below for sprint assignment.

## 3. Technology Stack

| Technology | How I use it |
| --- | --- |
| React | Builds the product browsing interface and updates it when someone searches or filters. |
| Vite | Runs the frontend during development and creates the production build. |
| Node.js | Runs the Express backend and JavaScript tooling. |
| Express | Provides product, category, alternative, suggestion-submission, health, and readiness API routes. |
| PostgreSQL | Stores structured product, category, French alternative, and pending suggestion data. |
| Docker | Packages the frontend and backend and provides a repeatable local setup. |
| Nginx | Serves the built frontend and forwards `/api/` requests to the backend. |
| Google Cloud Run | Runs the deployed frontend and backend containers. |
| Google Cloud SQL | Hosts the production PostgreSQL database. |
| Google Artifact Registry | Stores the container images used for deployment. |
| GitHub | Stores the project source, branches, commits, and pull requests. |
| GitHub Actions | Runs checks and deploys the application after qualifying changes to `main`. |
| Workload Identity Federation | Lets GitHub Actions authenticate to Google Cloud without a stored service-account key. |
| Jira | Tracks project epics and tasks, including the three completed sprint epics summarized below. |
| Confluence | Holds project planning notes and learning reflections used as supporting evidence. |
| GitHub Copilot | Assisted me with code review, tests, troubleshooting, and deployment workflow changes in Visual Studio Code. |

## 4. Application Architecture

The request path is:

1. A user opens the application in a browser.
2. Nginx serves the React files built by Vite.
3. When the browser requests `/api/products`, `/api/categories`, or `/api/alternatives`, Nginx forwards the request to Express.
4. Express uses the PostgreSQL connection pool to read the requested data.
5. Express returns JSON, and React displays the results.

Visitors can also submit product suggestions through `POST /api/suggestions`. Express validates the request and inserts it with a parameterized query; the database assigns the `pending` status. There is no public GET endpoint for submitted suggestions.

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

Expat Essentials France uses Docker to run the React frontend, Express backend, and PostgreSQL database in a consistent local environment.

The repository includes:

Dockerfile – A root-level multi-stage Dockerfile that builds the React frontend with Node.js and serves it using Nginx.

frontend/Dockerfile – Builds the React frontend container.

backend/Dockerfile – Builds the Express backend container.

docker-compose.yml – Configures the frontend, backend, and PostgreSQL services.

.dockerignore files – Exclude unnecessary files from Docker builds.

.env.example – Provides a template for local environment variables.

Docker Compose is the recommended way to run the complete application.

Docker Quick Start

Prerequisites

Install:

Git

Docker Desktop with Docker Compose

Make sure Docker Desktop is running before continuing.

Step 1: Clone the repository

Open Windows PowerShell and run:

git clone https://github.com/edpowell1967-crypto/expat-essentials-france.git
cd expat-essentials-france

Step 2: Configure environment variables

Create a local environment file:

Copy-Item .env.example .env

Open .env in a text editor and replace the example database password with a local development password.

Do not commit .env or store production credentials in the repository.

Step 3: Create the PostgreSQL volume

The Docker Compose configuration uses an external named volume for persistent database storage.

Create it using:

docker volume create expat-essentials-france_postgres_data

This preserves PostgreSQL data when application containers are stopped or recreated.

Step 4: Validate Docker Compose

docker compose config

This checks the Compose configuration before starting the application.

Step 5: Build and start the application

docker compose up --build -d

Docker Compose starts:

PostgreSQL database

Express backend

React frontend served through Nginx

Step 6: Verify the containers

docker compose ps

Confirm that the frontend, backend, and database containers are running.

Step 7: Open the application

Open the following address in your browser:

http://localhost:8080

The application should display the five sample American products and their French alternatives.

Verify the Local API

After the containers start, open PowerShell and run:

Backend health check

Invoke-RestMethod -Uri "http://localhost:8080/api/health" -Method Get

Database readiness check

Invoke-RestMethod -Uri "http://localhost:8080/api/ready" -Method Get

Expected database response:

status    : ready
database  : connected

Product catalog

Invoke-RestMethod -Uri "http://localhost:8080/api/products" -Method Get

A newly initialized database should return five products:

Peanut butter

Ranch dressing

Baking soda

Paper towels

Cotton swabs

Docker Troubleshooting

If the application does not start correctly, use the following checks.

Problem	Recommended action
Docker command fails	Confirm Docker Desktop is running.
Containers do not start	Run docker compose ps and inspect container logs.
Frontend does not load	Check whether port 8080 is already being used.
API requests fail	Inspect backend and frontend logs.
Database connection fails	Check the local .env settings and PostgreSQL container status.
Products are missing	Check database initialization and whether an existing persistent volume contains older data.
Recent changes do not appear	Rebuild the containers using docker compose up --build -d.

View container logs

docker compose logs --tail=50 frontend
docker compose logs --tail=50 backend
docker compose logs --tail=50 db

Check container status

docker compose ps

Check the PostgreSQL database

docker compose exec db pg_isready
``
Stop the Application

To stop the application without deleting the database volume:

docker compose down

The external PostgreSQL volume remains available for future use.

Important: PostgreSQL initialization scripts generally execute only when the database is first initialized. Rebuilding containers does not automatically replace data already stored in a persistent volume.

Standalone Frontend Docker Build

The repository also includes a root-level Dockerfile for demonstrating a standalone frontend build.

From the repository root:

docker build -t expat-essentials-frontend-root .

Run the container:

docker run --rm -p 8081:80 expat-essentials-frontend-root

Open:

http://localhost:8081

This demonstrates the React application running in an Nginx container.

The standalone frontend image does not include PostgreSQL or the Express backend. Use Docker Compose for the complete application.

Containerization Summary

Docker provides a repeatable development environment for Expat Essentials France. Docker Compose manages the frontend, backend, and PostgreSQL services together, while the separate Dockerfiles support cloud deployment.

The configuration also demonstrates environment-variable management, persistent database storage, container networking, and API communication through Nginx.

The repository includes a root-level multi-stage `Dockerfile` for building the React frontend with Node.js and serving it with Nginx, as well as dedicated Dockerfiles at `frontend/Dockerfile` and `backend/Dockerfile`. The root image is a standalone frontend container; use Docker Compose for the complete frontend, backend, and PostgreSQL application.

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

To build and run the standalone root frontend image for a local demonstration:

```powershell
docker build -t expat-essentials-frontend-root .
docker run --rm -p 8081:80 expat-essentials-frontend-root
```

The standalone image serves the frontend on <http://localhost:8081>; use Docker Compose when the frontend needs the local API and database services.

## 7. Google Cloud Deployment

The application is deployed as separate frontend and backend services on Google Cloud Run. The images are stored in Google Artifact Registry, and the production PostgreSQL database is hosted by Google Cloud SQL.

- **Google Cloud project:** `expat-essentials-france`
- **Region:** `europe-west9`
- **Cloud Run services:** `expat-essentials-frontend`, `expat-essentials-backend`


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

The frontend uses Vitest and React Testing Library. Its tests cover API loading, alternatives, category filtering, expanded search (including French alternatives, categories, descriptions, case, and whitespace), empty results and reset, API errors and retry, responsive behavior, and Product Suggestions form validation and submission. Frontend API requests are mocked, so these tests do not need a running backend or database.

The backend uses Node's built-in test runner. Its tests cover health and readiness, product/category/alternative routes, API and database errors, and Product Suggestions validation, insertion, safe failure responses, parameterized SQL handling, and the absence of a public suggestions GET route. Database interactions are mocked.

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

I reran the merged `origin/main` version at commit `a2d6dd3` while preparing this README. The frontend suite passed **28 tests**, the backend suite passed **17 tests**, and frontend linting and the production build passed. These are local results for that commit; check the linked workflow for later runs.

## 9. CI/CD Pipeline

The workflow is [`.github/workflows/ci.yml`](.github/workflows/ci.yml). It runs for pull requests targeting `main` and pushes to `main`.

The `checks` job installs dependencies, lints the frontend, runs the frontend and backend tests, builds the frontend, checks backend JavaScript syntax, and builds both Docker images. The `deploy` job depends on successful completion of `checks` and only runs for a push to `main`.

The Docker steps build images but do not start the containers or run browser end-to-end tests.

For deployment, GitHub Actions authenticates to Google Cloud using Workload Identity Federation instead of a stored service account key. It pushes SHA-tagged frontend and backend images to Artifact Registry and deploys them to Cloud Run. Deployment concurrency is configured so that a new deployment does not cancel one already running.

After deployment, the workflow checks backend `/api/health`, backend `/api/ready` (including HTTP 200 and the expected JSON fields), and `/api/health` through the frontend Nginx proxy. Failed checks have bounded retries and trigger the rollback handler. That handler attempts to restore both previously active revisions and verifies that each receives 100% of traffic. The rollback logic was validated with mock scenarios; I have not intentionally caused a production failure to test an actual rollback.

The workflow does not require `/api/products` to return a specific number of records as a deployment check.

## 10. Git Workflow

I used feature branches for separate changes and merged work through pull requests. The commit history shows descriptive changes for the React homepage, API integration, PostgreSQL, Docker, automated tests, readiness checks, rollback verification, expanded search, and Product Suggestions. Examples of merged work include:

- [Pull request #13: automated Cloud Run deployment](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13)
- [Pull request #17: frontend automated tests](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17)
- [Pull request #18: rollback verification](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18)
- [Pull request #21: expanded product search](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21)
- [Pull request #22: root Dockerfile](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22)
- [Pull request #23: Product Suggestions](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23)
- [Pull request #24: expanded-search reliability](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24)

Git history confirms feature branches and merged pull requests. It does not by itself confirm reviewer approvals; check each pull request's review record before claiming approvals as evidence.

## 11. Jira and Confluence

The supplied Jira CSV export confirms three completed sprint epics. The supplied assignment draft uses the labels Sprint 1 MVP Development, Sprint 2 CI/CD Automation, and Sprint 3 Feature Implementation and Final Testing; these do not match the Jira epic titles. The export does not establish a one-to-one mapping between them, so this README uses the Jira epic names and parent relationships as the sprint record.

| Jira sprint / epic | Completed Jira tasks | Recorded aggregate time |
| --- | --- | ---: |
| Sprint 1 — Application Foundation ([EEFM-33](https://edpowell1967.atlassian.net/browse/EEFM-33), Done) | EEFM-1–8: repository, React/Vite homepage, Express API, PostgreSQL schema and seed data, initial API/database verification. | 5h |
| Sprint 2 — Integration and Docker ([EEFM-34](https://edpowell1967.atlassian.net/browse/EEFM-34), Done) | EEFM-9–15: connect Express/PostgreSQL and React/Express, product search, alternatives/categories, frontend/backend Dockerfiles, Compose, local verification. | 3h 30m |
| Sprint 3 — CI/CD and Cloud Deployment ([EEFM-35](https://edpowell1967.atlassian.net/browse/EEFM-35), Done) | EEFM-16–23: GitHub Actions, CI checks, Google Cloud project, Artifact Registry, Cloud Run services, cloud database documentation, and deployment README. | 5h 45m |
| **Total recorded for the three sprint epics** | Jira `Σ Time Spent` aggregate from the supplied CSV export. This is recorded time, not a claim of total project effort. | **14h 15m** |

The Jira export contains issue types `Epic` and `Task`, rather than Jira issues typed as user stories. The following assignment-facing stories are therefore summaries reconstructed from Jira task descriptions and implemented behavior, not verbatim Jira story records:

- **Browse the catalog:** As an American living in France, I want to browse familiar products and French alternatives. Acceptance evidence: API-loaded products/categories/alternatives, product descriptions, category filtering, and five seeded products. Jira tasks EEFM-3–8.
- **Search the catalog:** As a visitor, I want to find products by American name, French alternative, category, description, or alternative notes. Acceptance evidence: case-insensitive trimmed search, category combination, empty-results message, and reset behavior. Jira task EEFM-11 covers initial product search; expanded search is evidenced by PRs #21 and #24.
- **Suggest a product:** As a visitor, I want to submit an American product and optional French alternative information. Acceptance evidence: required product/category fields, optional alternative/location/comments, server-side validation, parameterized insert, pending status, success/error feedback, and no public suggestions list. [Jira issue EEFM-27](https://edpowell1967.atlassian.net/browse/EEFM-27) and [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23).
- **Test and deploy safely:** As the developer, I want automated checks to gate deployment. Acceptance evidence: frontend/backend tests, lint/build checks, Docker builds, Cloud Run health/readiness checks, and rollback verification (mock scenarios). Jira tasks EEFM-16–21 and PR #18.

The Jira export also records later work outside the three completed epics. EEFM-24–26 (cloud database and application integration) and EEFM-27 (Product Suggestions) are marked Done, while their parent epics EEFM-36 and EEFM-37 remain To Do in the export. EEFM-28 (administrator review), EEFM-30 (accounts), and EEFM-31 (affiliate links) are To Do. The export marks EEFM-29 (product reviews and ratings) Done, but no review/rating implementation was found in the current `main` code; that Jira status needs reconciliation before describing reviews or ratings as delivered. EEFM-32 is labelled Sprint 3 but parented to Sprint 1 epic EEFM-33, so it is not included in the sprint task summaries above.

The December 9 Confluence planning notes contain learning reflections about the application stack and Git, API/Docker troubleshooting, and an Nginx/Cloud Run deployment problem. The Jira export does not contain formal sprint review minutes, meeting dates, attendee/demo records, feedback, or retrospective action owners. Treat the Confluence reflections as written learning notes, not proof that formal review and retrospective ceremonies occurred. Confirm that the Jira board and Confluence pages are accessible to the instructor before submission.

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
- **Backend readiness:** <https://expat-essentials-backend-184092474603.europe-west9.run.app/api/ready>
- **Products through the frontend proxy:** <https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products>
- **GitHub Actions:** <https://github.com/edpowell1967-crypto/expat-essentials-france/actions>
- **Deployment pull request:** [PR #13 (merged)](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13)
- **Expanded search:** [PR #21](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21) | [PR #24 reliability](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24)
- **Root Dockerfile:** [PR #22](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22)
- **Product Suggestions:** [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23)
- **Jira board:** [Link from `main`](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiYjgzZjI3NDZiMDExNDJlYWE0ZTQ4YThmMzc4NGM4NmYiLCJwIjoiaiJ9) | [Direct board link](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiZjZmMTUyMjI5ZGMyNDUzM2ExZWExZTU5MjhiMTRhZmIiLCJwIjoiaiJ9)
- **Confluence:** [Project overview from `main`](https://edpowell1967.atlassian.net/wiki/x/YoAC) | [Confluence space overview](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/overview)
- **Confluence planning notes:** [December 9 notes](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1572875/Expat-Essentials-France-Thoughts-and-Planning-Notes-9-Dec-2026) | [December 13 future-planning notes](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1540124/Expat-Essentials-France-Future-Updates-and-Development-Planning-Notes-13-Dec-2026) | [AI development notes](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1572885/AI-role-in-development-my-project)

## Final Project Requirements and How They Were Met

| Requirement | Points | How I Met the Requirement | Evidence | Status |
| --- | ---: | --- | --- | --- |
| Application | 50 | The application provides product browsing, expanded search, category filtering, French alternatives, loading/error/retry states, responsive layout, and Product Suggestions. Accounts, affiliate links, product details, and reviews/ratings are not verified as implemented. Instructor scoring of UI quality and code quality is still required. | [`frontend/src/App.jsx`](frontend/src/App.jsx), [`frontend/src/App.css`](frontend/src/App.css), [`backend/server.js`](backend/server.js), [`backend/db.js`](backend/db.js), [`frontend/src/App.test.jsx`](frontend/src/App.test.jsx), [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23), [PR #24](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24) | Needs instructor review |
| CI/CD | 30 | GitHub Actions runs checks for pushes and pull requests to `main`; deployment waits for successful checks. The workflow includes health/readiness checks and rollback handling. Rollback verification used mock scenarios, not an induced production failure. | [`.github/workflows/ci.yml`](.github/workflows/ci.yml), [PR #13](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13), [PR #17](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17), [PR #18](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18) | Evidence available |
| Containerization | 20 | A root multi-stage Dockerfile builds the frontend; separate frontend/backend Dockerfiles and Compose provide the full local stack. Environment variables use `.env` and `.env.example`; no credentials are embedded in the images. Cross-platform operation has not been separately tested. | [Root `Dockerfile`](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/Dockerfile), [`frontend/Dockerfile`](frontend/Dockerfile), [`backend/Dockerfile`](backend/Dockerfile), [`docker-compose.yml`](docker-compose.yml), [`.env.example`](.env.example), [PR #22](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22) | Evidence available; cross-platform check outstanding |
| Cloud Deployment | 25 | Cloud Run frontend/backend, Cloud SQL readiness, and product API responses have point-in-time verification. Jira EEFM-27 records production testing of Product Suggestions; recheck current deployments and live links before submission. Long-term uptime is not established. | [Live application](https://expat-essentials-frontend-184092474603.europe-west9.run.app), [workflow](.github/workflows/ci.yml), [`/api/health`](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health), [`/api/ready`](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/ready) | Point-in-time evidence |
| Git Workflow | 25 | Feature branches and merged pull requests document changes to deployment, tests, rollback, search, containerization, and suggestions. Reviewer approvals should be confirmed in the PR records. | [PR #13](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13), [PR #17](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17), [PR #18](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18), [PR #21](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21), [PR #22](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22), [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23), [PR #24](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24) | Evidence available; review records to confirm |
| Project Management | 25 | Jira export confirms three completed sprint epics and 14h 15m recorded aggregate time. Formal review/retrospective records are not in the export; EEFM-32 has conflicting parent/sprint data, and some completed child issues have open parent epics. | [Jira board](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiYjgzZjI3NDZiMDExNDJlYWE0ZTQ4YThmMzc4NGM4NmYiLCJwIjoiaiJ9), [Confluence space](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/overview) | Evidence available; records to reconcile |
| Documentation | 25 | This README includes setup, stack, architecture, tests, AI-use examples, Jira sprint records, and rubric evidence. Confirm Confluence access and whether AI-generated comments need to be identified. | [`README.md`](README.md), [`docs/Project-Proposal.md`](docs/Project-Proposal.md), [`docs/Minimum_Viable_Product_Definition.md`](docs/Minimum_Viable_Product_Definition.md) | Evidence available; access to confirm |
| **Total** | **200** |  |  |  |
