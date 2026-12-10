# Expat Essentials France

**Helping Americans in France find familiar products and French alternatives.**

**Author:** Ed Powell  
**Project:** College capstone web application  
**Status:** MVP working locally; frontend and backend deployed to Google Cloud Run

## About the Project

As an American living in France, I have found that familiar products can be difficult to locate. Expat Essentials France helps users search for American products, discover French alternatives, and eventually share recommendations in one place.

## Target Users

- Americans living in France
- International students and military families
- People relocating to France

## MVP Features

- Search for American products
- View French product alternatives
- Browse product categories
- Display product information from PostgreSQL through the Express API

**Keeping information current:** Community suggestions and administrator review are planned for a later phase. The MVP does **not** use the Amazon API.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | React and Vite |
| Backend | Node.js and Express |
| Database | PostgreSQL 16 |
| Local containers | Docker and Docker Compose |
| Version control | Git and GitHub |
| Automated CI | GitHub Actions |
| Cloud deployment | Google Cloud Run |
| Container registry | Google Artifact Registry |
| AI development assistance | GitHub Copilot |
| Project management | Jira |
| Documentation | Confluence |

Open-source technologies are used where practical, alongside required cloud and development services.

## MVP Progress

- [x] Create GitHub repository and README
- [x] Use feature branches, commits, and pull requests
- [x] Build React homepage
- [x] Build Express API
- [x] Create PostgreSQL tables and load five sample products
- [x] Connect React, Express, and PostgreSQL locally
- [x] Build and run all three services with Docker Compose
- [x] Test local website, search, and API endpoints
- [x] Configure GitHub Actions and pass CI checks
- [x] Deploy frontend to Google Cloud Run
- [x] Deploy backend to Google Cloud Run
- [x] Verify the public backend health endpoint
- [ ] Connect the cloud backend to hosted PostgreSQL
- [ ] Display live product data on the public website
- [ ] Verify public Jira and Confluence links and finalize documentation

## Current Deployment Status

**Local application:** Working. React, Express, and PostgreSQL run together through Docker Compose. The homepage displays five products from the database, and local API tests passed.

**Google Cloud frontend:** Deployed successfully. The homepage loads publicly, but product data does not appear yet.

**Google Cloud backend:** Deployed successfully. The `/api/health` endpoint responds. Database-backed API endpoints are not yet connected to a cloud database.

**Cloud database:** Not deployed. PostgreSQL currently runs in Docker on the developer's computer to avoid additional hosting costs during the MVP phase.

This limitation is documented because the course MVP instructions allow an attempted cloud deployment while development continues.

## Live Links

- [GitHub repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- [Google Cloud frontend](https://expat-essentials-frontend-184092474603.europe-west9.run.app)
- [Google Cloud backend health check](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health)
- **Jira project:** (https://edpowell1967.atlassian.net/jira/software/projects/EEF/boards/4/backlog?epics=visible&atlOrigin=eyJpIjoiN2ZhNDBiOTVmNDdjNGY1NmFlMDk5ZTIwODIzMTgzOGEiLCJwIjoiaiJ9)
- **Confluence space:** (https://edpowell1967.atlassian.net/wiki/x/2QEB)

## Run Locally

**Requirements:** Docker Desktop, Git, and a local `.env` file with database settings.

1. Open the project folder in VS Code.
2. Make sure Docker Desktop is running.
3. From the project root, run `docker compose up -d --build`.
4. Open the website at `http://localhost:8080`.
5. Test the API at `http://localhost:8080/api/products`.
6. Check containers with `docker compose ps`.
7. Stop containers with `docker compose stop`.

Do not use `docker compose down -v` unless you intend to remove stored database data.

Keep the actual `.env` file out of GitHub. Use `.env.example` as a template without real secrets.

## GitHub and AI Workflow

Features were developed on separate branches and integrated using pull requests. GitHub Actions runs automated checks and builds. GitHub Copilot assisted with React components, Express routes, PostgreSQL integration, Docker configuration, Nginx, and CI workflow development. AI-generated changes were reviewed and tested locally.

## Next Steps

1. Decide on affordable cloud PostgreSQL hosting.
2. Connect the deployed Express backend to the cloud database securely.
3. Connect the public React frontend to the deployed backend.
4. Add user suggestions and an administrator review process to keep information current.
5. Complete Jira and Confluence documentation and verify public access.

## Project Goal

The long-term goal is to create a useful community resource that helps Americans living in France find familiar products and practical local alternatives.
