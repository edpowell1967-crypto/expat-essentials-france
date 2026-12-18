# Expat Essentials France

**Helping Americans in France find familiar products and French alternatives.**

## Project Overview
Expat Essentials France is a web application designed to help Americans living in France find familiar American products, explore French alternatives, and make informed shopping decisions. The project grew from the practical challenges of adapting to everyday shopping in France.

- **Author:** Ed Powell
- **Project:** College capstone web application

## Instructor Access: Dr. Molina
Dr. Molina has been invited by email to the project resources. The links below are intended to provide direct access to the project evidence.

- **GitHub repository:** [Expat Essentials France repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- **Jira project and sprint board:** [Expat Essentials France Jira board](https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&atlOrigin=eyJpIjoiM2JhZDUzYTk0MTdiNDFkNWE1NDI3ZGNjNTYxNWU5YTMiLCJwIjoiaiJ9)
- **Confluence Project Overview:** [Project Overview]https://edpowell1967.atlassian.net/wiki/spaces/~712020ce8b22f571dd40b885276b6b4fb63921/embed/1638402?atlOrigin=eyJpIjoiNGE5MDgwY2RkMTJiNDA1Y2IyMDk3ZGYwOWIyMzUwYTEiLCJwIjoiYyJ9

**Access note:** Jira and Confluence require invited access; public access is not enabled. Confirm that the instructor invitation works before submission.

## Problem and Target Users
Americans relocating to France may struggle to recognize local equivalents of products they used in the United States. This app is intended for American expatriates and newcomers who need a simple way to browse products and discover potential substitutes.

## Core Features and MVP Scope
1. Browse a catalog of familiar American products.
2. View product categories and descriptions.
3. Discover suggested French alternatives when available.
4. Access the application through a simple, responsive interface.

The MVP focuses on browsing and displaying product information. **User accounts and affiliate links are not included in the current MVP scope.** Their inclusion in a later release is undecided.
Community suggestions and administrator review are potential later enhancements. The MVP does not use the Amazon API.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | React and Vite |
| Backend | Node.js and Express REST API |
| Database | PostgreSQL |
| Local containers | Docker and Docker Compose |
| Version control | Git and GitHub |
| Automated CI | GitHub Actions |
| Cloud deployment | Google Cloud Run |
| Container registry | Google Artifact Registry |
| AI development assistance | GitHub Copilot |
| Project management | Jira |
| Documentation | Confluence |

## MVP Progress and Deployment Status

- [x] Build the React homepage and Express API.
- [x] Create the PostgreSQL data layer and connect the application locally.
- [x] Run the frontend, backend, and database with Docker Compose.
- [x] Configure GitHub Actions and build the frontend and backend Docker images.
- [x] Deploy the frontend and backend services to Google Cloud Run.
- [x] Verify the deployed backend health endpoint.
- [ ] Connect the deployed backend to hosted PostgreSQL.
- [ ] Display live database-backed product data on the public website.
- [ ] Confirm instructor access to Jira and Confluence.

The local application runs with Docker Compose and uses PostgreSQL. The frontend and backend are deployed to Cloud Run, but the deployed backend is not yet connected to hosted PostgreSQL. The frontend is publicly available, but live product data is not yet displayed there. The cloud database remains a future deployment step.

## AI Integration Strategy
GitHub Copilot supported planning, coding assistance, troubleshooting, documentation, and test development. It assisted with React components, Express routes, PostgreSQL integration, Docker and Nginx configuration, and the CI workflow. Suggestions were reviewed and tested locally; an AI-powered feature for end users is not implemented.

## Agile Planning and Evidence
Jira contains, or should be updated to contain, the following evidence for instructor review:
- 2–3 epics covering the major feature areas.
- User stories in the format: “As a [user], I want [feature] so that [benefit].”
- Actionable subtasks under each story.
- Acceptance criteria for every story.
- At least two scheduled sprints: **Sprint 1, MVP by Unit 12**; **Sprint 2, completed application by Unit 14**.

The Confluence **Project Overview** should document the project proposal, technology choices, MVP scope, and links back to Jira and GitHub.

## Live Links

- [GitHub repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- [Google Cloud frontend](https://expat-essentials-frontend-184092474603.europe-west9.run.app)
- [Google Cloud backend health check](https://expat-essentials-backend-184092474603.europe-west9.run.app/api/health)
- Jira and Confluence links are listed under [Instructor Access](#instructor-access-dr-molina); they require invited access.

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

Features were developed on separate branches and integrated using pull requests. GitHub Actions runs frontend linting and a production build, checks backend JavaScript syntax, and builds both Docker images. Copilot suggestions were reviewed and tested locally.

## Next Steps

1. Decide on affordable cloud PostgreSQL hosting.
2. Connect the deployed Express backend to the cloud database securely.
3. Connect the public React frontend to the deployed backend.
4. Add user suggestions and an administrator review process to keep information current.
5. Complete Jira and Confluence documentation and verify public access.
