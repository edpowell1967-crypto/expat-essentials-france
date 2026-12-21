# Expat Essentials France | Agile Sprint Documentation and Project Evidence

**Status:** Draft for review — not published

**Project repository:** [Expat Essentials France](https://github.com/edpowell1967-crypto/expat-essentials-france)

> **Verification note:** This draft uses repository history and the Confluence planning notes available at review time. It does not have a Jira issue export, sprint report, or worklog export. Story statements below are drafted from implemented behavior; they are not claimed to be original Jira issues. Confirm the sprint mapping, dates, story IDs, review outcomes, and hours before publishing.

## 1. Project overview

Expat Essentials France is a web application that helps Americans living in France find familiar American products and French alternatives. I chose the project because shopping in another country can make familiar products harder to find and identify. My project proposal describes a central guide where people can search products and share useful recommendations.

The current application has a React and Vite frontend, an Express API, and a PostgreSQL database. It displays product categories and French alternatives, supports product search and category filtering, and includes API loading, error, and retry states. The current main branch also contains an anonymous Product Suggestions form.

The original Unit 12 MVP note proposed registration, login, product details, French alternatives, Amazon affiliate links, and MongoDB. Those original requirements are not all in the delivered application: it is a public product guide, uses PostgreSQL, and does not provide user accounts, affiliate links, or a separate product-detail page.

**Sources:** [Project proposal](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/docs/Project-Proposal.md), [MVP definition](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/docs/Minimum_Viable_Product_Definition.md), [README on main](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/README.md).

## Sprint mapping to verify

The available records describe two different sprint breakdowns:

- The project README describes **Sprint 1: MVP Development**, **Sprint 2: CI/CD Automation**, and **Sprint 3: Feature Implementation and Final Testing**.
- The Confluence planning note dated December 9, 2026 describes **Sprint 1: Application Foundation**, **Sprint 2: Integration and Docker**, and **Sprint 3: CI/CD and Cloud Deployment**.

These are not the same mapping. The sections below use the requested assignment headings, while preserving the Confluence-recorded activities as evidence. Confirm the official sprint names and issue assignments against Jira before publishing. The commit dates below show development chronology only; they do not prove which Jira sprint contained a change.

## 2. Sprint 1: MVP development

### Goal and recorded work

The Confluence planning note describes Sprint 1 as building the application foundation. It records setting up the repository and React/Vite, creating the homepage and Express backend, configuring PostgreSQL tables, adding five sample products, and testing the initial API.

Repository history supports this general sequence:

- [`b3e30f3`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/b3e30f3): first React homepage.
- [`7f48f2e`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/7f48f2e): Express API.
- [`906bd90`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/906bd90): PostgreSQL database setup.
- [`15bf9f0`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/15bf9f0): Express-to-PostgreSQL connection.
- [`0aeffaa`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/0aeffaa): React frontend connected to the API.

Story/issue mapping is unverified. Draft stories reconstructed from current functionality are in [Section 5](#5-user-stories-and-acceptance-criteria).

## 3. Sprint 2: CI/CD automation

### Goal and recorded work

The README assigns CI/CD automation to Sprint 2. The Confluence planning note instead places integration and Docker in Sprint 2, and CI/CD and Cloud Run deployment in Sprint 3. The records therefore do not verify the sprint assignment of this work.

The repository shows Docker packaging and GitHub Actions being added after the initial application:

- [`3b07050`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/3b07050): Dockerized the application.
- [`6e55a68`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/6e55a68): added GitHub Actions.
- [`dfd2e4e`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/dfd2e4e): added the automated Cloud Run deployment workflow.
- [`7373dcb`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/7373dcb): added database readiness verification to deployment.

Story/issue mapping is unverified. Draft stories reconstructed from current functionality are in [Section 5](#5-user-stories-and-acceptance-criteria).

## 4. Sprint 3: Feature implementation and final testing

### Goal and recorded work

This heading follows the README’s assignment sprint themes. The Confluence planning note uses Sprint 3 for CI/CD and Cloud Run deployment, so the exact Sprint 3 allocation still needs confirmation.

Later repository changes added or expanded:

- Frontend retry behavior and automated tests: [`4d06e87`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/4d06e87) and [`b346454`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/b346454).
- PostgreSQL readiness and deployment checks: [`230914f`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/230914f) and [`7373dcb`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/7373dcb).
- Rollback verification: [`a73416a`](https://github.com/edpowell1967-crypto/expat-essentials-france/commit/a73416a), using mock scenarios.
- Expanded product search: [PR #21](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21) and [PR #24](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24).
- Product Suggestions: [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23), including a PostgreSQL migration and a form that submits suggestions with a pending status.

The December 13 Confluence planning note listed product suggestions as a future community feature and described an administrator approval process as a plan. The current implementation stores suggestions as pending but does not include a public administration or moderation interface. Do not describe that planned approval process as completed.

## 5. User stories and acceptance criteria

The stories below are reconstructed from the implemented application and are included as a documentation draft, not as verified Jira records. Their original issue IDs, wording, owners, and sprint assignments must be checked in Jira.

### Browse the product catalog

**Draft story:** As an American living in France, I want to browse familiar products and French alternatives so that I can find local options.

- The frontend loads product, category, and alternative data through the API.
- Product cards show product names, categories, descriptions, and available French alternatives.
- Visitors can choose a product category.
- The repository seed data includes five sample products.

**Evidence:** [App.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.jsx), [backend/server.js](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/server.js), [database/init.sql](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/database/init.sql), [App.test.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.test.jsx), [server.test.js](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/server.test.js).

### Search the catalog

**Draft story:** As a visitor, I want to search product names, French alternatives, categories, and descriptions so that I can find a product using the words I know.

- Search is case-insensitive and trims leading/trailing spaces.
- Search results continue to respect the selected category.
- Empty results and the existing reset action remain available.
- Missing/null product or alternative values are handled without breaking filtering.

**Evidence:** [App.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.jsx), [App.test.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.test.jsx), [PR #24](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24).

### Suggest a product

**Draft story:** As a visitor, I want to suggest an American product and optional French alternative information so the guide can be expanded.

- Product name and category are required; optional fields include French alternative, location, and comments.
- The backend validates input and accepts valid submissions through `POST /api/suggestions`.
- The database assigns a pending status.
- Submitted suggestions are not publicly readable through a GET route.

**Evidence:** [App.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.jsx), [App.test.jsx](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/src/App.test.jsx), [backend/server.js](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/server.js), [server.test.js](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/server.test.js), [migration](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/database/migrations/20261219_create_product_suggestions.sql), [PR #23](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23).

### Check and deploy changes

**Draft story:** As the developer, I want automated checks to run before deployment so broken changes are less likely to reach the live application.

- Pull requests targeting `main` and pushes to `main` run frontend linting, frontend and backend tests, a frontend production build, backend syntax checks, and frontend/backend Docker image builds.
- Deployment is gated on successful checks and runs on a push to `main`.
- Deployment uses GitHub Actions Workload Identity Federation for Google Cloud authentication.
- Deployment checks backend health/readiness and the frontend API proxy.
- Rollback verification logic checks whether previous revisions receive traffic; it was validated with mock scenarios, not by intentionally causing a production failure.

**Evidence:** [CI workflow](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/.github/workflows/ci.yml), [PR #13](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13), [PR #18](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18).

## 6. Time tracking summary

No Jira worklog export or time-entry record was available during this review. I have not estimated or filled in hours.

| Sprint | Logged time | Evidence/status |
| --- | --- | --- |
| Sprint 1 | Not verified | Retrieve the Jira sprint worklog report. |
| Sprint 2 | Not verified | Retrieve the Jira sprint worklog report. |
| Sprint 3 | Not verified | Retrieve the Jira sprint worklog report. |
| **Total** | **Not verified** | Do not calculate until the underlying worklogs are checked. |

## 7. Architecture decisions

The project proposal and Confluence planning notes record the selected technologies. The reasons below summarize the written notes and current implementation; they are not formal ADRs. Please confirm that this wording matches my own decision-making before publishing.

| Decision | Recorded reason/use | Evidence |
| --- | --- | --- |
| React and Vite | React builds the interactive product browser; Vite supports frontend development and production builds. | [Project proposal](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/docs/Project-Proposal.md), [frontend package](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/package.json) |
| Node.js and Express | Express provides the JSON API used by the React app. | [backend/server.js](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/server.js) |
| PostgreSQL | Stores related categories, products, alternatives, and suggestions. The MVP note originally proposed MongoDB; the implemented schema is PostgreSQL. | [database/init.sql](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/database/init.sql), [MVP definition](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/docs/Minimum_Viable_Product_Definition.md) |
| Docker and Compose | Package frontend/backend services and run the local application with PostgreSQL. | [docker-compose.yml](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/docker-compose.yml), [frontend Dockerfile](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/Dockerfile), [backend Dockerfile](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/backend/Dockerfile), [root Dockerfile](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/Dockerfile) |
| Nginx | Serves the built frontend and proxies `/api/` requests to Express; the Cloud Run configuration uses the deployed backend URL. | [local Nginx config](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/nginx.conf), [Cloud Run Nginx config](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/frontend/nginx.cloudrun.conf) |
| Cloud Run, Cloud SQL, and Artifact Registry | Run the frontend/backend services, host PostgreSQL, and store deployment images. | [CI/CD workflow](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/.github/workflows/ci.yml), [deployment PR #13](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13) |
| GitHub Actions and Workload Identity Federation | Run checks and deployment without storing a service-account key in the repository. | [CI/CD workflow](https://github.com/edpowell1967-crypto/expat-essentials-france/blob/main/.github/workflows/ci.yml) |

## 8. Sprint reviews and retrospectives

The Confluence planning note contains learning reflections and a deployment challenge, but I did not find formal sprint review minutes, attendee lists, acceptance decisions, or a documented retrospective action log. These notes are evidence of written reflection, not proof that formal ceremonies occurred.

| Sprint | Available reflection/evidence | Review or retrospective details still needed |
| --- | --- | --- |
| Sprint 1 | The December 9 planning note records learning about how the frontend, backend, and database fit together, plus branches/commits and Copilot-assisted work. | Review date, demoed stories, feedback, accepted/rejected work, retrospective actions, and Jira links. |
| Sprint 2 | The December 9 planning note records learning about API communication, Docker, and troubleshooting. | Confirm whether this is the official Sprint 2; record review date, feedback, and actual retrospective actions. |
| Sprint 3 | The December 9 planning note records an Nginx/Cloud Run deployment problem and its troubleshooting. Later repository evidence includes tests, readiness, rollback verification, expanded search, and product suggestions. | Resolve the sprint-mapping conflict; record review date, feedback, retro actions, owners, and Jira story links. |

**Before publishing:** replace these notes with verified meeting records or keep the gaps explicitly marked as “not recorded.”

## 9. Final rubric alignment

The point values below total 200. This is an evidence map, not a self-awarded score.

| Requirement | Points | Evidence currently available | Status / remaining verification |
| --- | ---: | --- | --- |
| Application | 50 | Product catalog, categories, French alternatives, expanded search, API errors/retry, and suggestions form. | Implementation evidence exists. Original registration/login, affiliate links, and a dedicated product-detail page are not implemented; instructor scoring needs review. |
| CI/CD | 30 | GitHub Actions checks, Docker image builds, Cloud Run deployment gating, health/readiness checks, and rollback verification logic. | Evidence exists. Rollback was tested with mock scenarios, not a production failure. |
| Containerization | 20 | Frontend, backend, and root Dockerfiles plus Compose configuration. | Evidence exists; cross-platform rubric evidence should be confirmed separately. |
| Cloud Deployment | 25 | Public Cloud Run links and production health/product endpoints documented in the README. | Point-in-time links/evidence; verify they remain available before publication. |
| Git Workflow | 25 | Feature commits and merged PRs, including PRs #13, #17, #18, #21, #22, #23, and #24. | Git evidence exists; reviewer approvals and sprint-to-PR mapping need confirmation. |
| Project Management | 25 | Confluence planning notes describe sprint goals and work; README lists three assignment sprint themes. | Needs verification: the sprint breakdowns conflict, and Jira issue mapping, formal reviews/retrospectives, and time tracking were not confirmed. |
| Documentation | 25 | README, project proposal, MVP note, and Confluence planning/AI notes. | Evidence exists; confirm final Confluence permissions and whether AI-generated comments are required or present. |
| **Total possible** | **200** |  | **No score assigned.** |

## 10. Evidence links

### GitHub

- [Repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- [GitHub Actions](https://github.com/edpowell1967-crypto/expat-essentials-france/actions)
- [PR #13 — deployment work](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/13)
- [PR #17 — frontend tests](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/17)
- [PR #18 — rollback verification](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/18)
- [PR #21 — expanded search](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/21)
- [PR #22 — root Dockerfile](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/22)
- [PR #23 — Product Suggestions](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/23)
- [PR #24 — expanded-search reliability](https://github.com/edpowell1967-crypto/expat-essentials-france/pull/24)

### Jira and Confluence

- [Jira board](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&issueParent=10115%2C10116&atlOrigin=eyJpIjoiYjgzZjI3NDZiMDExNDJlYWE0ZTQ4YThmMzc4NGM4NmYiLCJwIjoiaiJ9) — board link recorded; Jira sprint, issue, and worklog contents still need verification.
- [Confluence space overview](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/overview)
- [Confluence project overview (archived)](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/66009/Expat-Essentials-France-Project-Overview)
- [Confluence planning notes — December 9, 2026](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1572875/Expat-Essentials-France-Thoughts-and-Planning-Notes-9-Dec-2026)
- [Confluence future updates and development notes — December 13, 2026](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1540124/Expat-Essentials-France-Future-Updates-and-Development-Planning-Notes-13-Dec-2026)
- [Confluence AI development notes](https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/pages/1572885/AI-role-in-development-my-project)

### Deployment

- [Deployed frontend](https://expat-essentials-frontend-184092474603.europe-west9.run.app)
- [Backend health endpoint](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health)
- [Products through the frontend proxy](https://expat-essentials-frontend-184092474603.europe-west9.run.app/api/products)
- [Backend readiness endpoint](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/ready)

**Deployment evidence is point-in-time.** Recheck the live links and access permissions before publishing this page.
