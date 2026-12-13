# Expat Essentials France

## Project Overview
Expat Essentials France is a web application designed to help Americans living in France find familiar American products, explore French alternatives, and make informed shopping decisions. The project grew from the practical challenges of adapting to everyday shopping in France.

## Instructor Access: Dr. Molina
Dr. Molina has been invited by email to the project resources. The links below are intended to provide direct access to the project evidence.

- **GitHub repository:** [Expat Essentials France repository](https://github.com/edpowell1967-crypto/expat-essentials-france)
- **Jira project and sprint board:** https://edpowell1967.atlassian.net/jira/software/c/projects/EEFM/boards/5/backlog?epics=visible&atlOrigin=eyJpIjoiM2JhZDUzYTk0MTdiNDFkNWE1NDI3ZGNjNTYxNWU5YTMiLCJwIjoiaiJ9
- **Confluence Project Overview:** (https://edpowell1967.atlassian.net/wiki/x/J4AX)

**Access note:** Invitations have been sent, but access and public/guest viewing must still be tested. 

## Problem and Target Users
Americans relocating to France may struggle to recognize local equivalents of products they used in the United States. This app is intended for American expatriates and newcomers who need a simple way to browse products and discover potential substitutes.

## Core Features and MVP Scope
1. Browse a catalog of familiar American products.
2. View product categories and descriptions.
3. Discover suggested French alternatives when available.
4. Access the application through a simple, responsive interface.

The MVP focuses on browsing and displaying product information. **User accounts and affiliate links are not included in the current MVP scope.** Their inclusion in a later release is undecided.

## Technology Stack
- **Frontend:** React with Vite
- **Backend:** Node.js and Express REST API
- **Database:** PostgreSQL
- **Containers:** Docker and Docker Compose
- **Automated workflows:** GitHub Actions
- **Cloud deployment:** Google Cloud Run
- **Development assistance:** Microsoft Copilot

## AI Integration Strategy
Microsoft Copilot supports planning, coding assistance, troubleshooting, documentation, and test development. AI-generated suggestions are reviewed and tested before use. An AI-powered feature for end users is not currently claimed as implemented.

## Agile Planning and Evidence
Jira contains, or should be updated to contain, the following evidence for instructor review:
- 2–3 epics covering the major feature areas.
- User stories in the format: “As a [user], I want [feature] so that [benefit].”
- Actionable subtasks under each story.
- Acceptance criteria for every story.
- At least two scheduled sprints: **Sprint 1, MVP by Unit 12**; **Sprint 2, completed application by Unit 14**.

The Confluence **Project Overview** should document the project proposal, technology choices, MVP scope, and links back to Jira and GitHub.

## Running Locally
This repository uses Docker Compose for local development. From the repository root, with Docker Desktop running and the required environment variables configured:

```powershell
docker compose config
docker compose up --build -d
docker compose ps
```

Check the application and API using the ports configured in `docker-compose.yml`. Do not commit secrets or `.env` files.

## Repository and Documentation Checklist
- [ ] Confirm GitHub repository link works for Dr. Molina.
- [ ] Replace the Jira placeholder with the exact board/project URL.
- [ ] Replace the Confluence placeholder with the exact space/page URL.
- [ ] Confirm Jira epics, stories, subtasks, acceptance criteria, and two sprints are visible.
- [ ] Confirm Confluence Project Overview is readable.
- [ ] Verify public-viewing requirements or obtain instructor confirmation that invited access is acceptable.
- [ ] Keep the Unit 11 proposal, Jira, Confluence, and README consistent.

## Scope Freeze for Unit 11
No PostgreSQL schema or integration changes are proposed in this README update. Database changes will be considered after the current assignment is submitted.
