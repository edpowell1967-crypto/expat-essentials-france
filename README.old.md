🇫🇷 Expat Essentials France
Helping Americans in France Find Familiar Products, French Alternatives, and Trusted Recommendations
Project Author: Ed Powell
Project Type: Full-Stack Web Application
Development Approach: Agile / Scrum
Project Status: MVP Development

1. Project Overview
Expat Essentials France is a web application designed to help Americans living in France find familiar American products and suitable French alternatives.

Living in another country can make it difficult to find everyday products that are common in the United States.

This application will provide one place where users can search for products, discover French substitutes, and share recommendations with other expats.

The project is being developed as a college capstone project using modern software development tools and practices.

The long-term goal is to create a useful online resource for Americans living in France.

2. Problem Statement
Americans living in France often have difficulty finding familiar products, including:

American food and ingredients
Household cleaning products
Personal care products
Cooking and baking supplies
Everyday household items
Finding these products often requires searching multiple websites, stores, forums, and social media groups.

Expat Essentials France will help users save time by bringing product information and recommendations together in one searchable application.

3. Target Users
The application is designed for:

American expats living in France
U.S. military families
International students
Americans relocating to France
Business travelers
English-speaking residents interested in American products
4. Core Application Features
Feature 1: Product Search
Users will be able to search for American products using product names or keywords.

Feature 2: French Product Alternatives
The application will display suggested French alternatives for American products.

Feature 3: Product Categories
Products will be organized into categories such as:

Food and Groceries
Household Products
Personal Care
Cooking and Baking
Other Everyday Products
Feature 4: Community Recommendations
Users will be able to submit product recommendations, reviews, and suggestions.

Submitted information will be reviewed before publication.

5. Keeping Product Information Current
The application will not use the Amazon Product Advertising API during the initial development.

Instead, product information will be maintained through a community-based approach.

The planned process includes:

Users submit new product suggestions.
Users report outdated product information.
Administrators review submitted changes.
Approved updates are added to the database.
Product information is reviewed regularly.
This approach will allow the application to grow without depending on external shopping APIs.

6. Technology Stack
The project will use open-source technologies wherever possible to reduce development and operating costs.

Component	Technology
Frontend	React
Backend	Node.js
API Framework	Express.js
Database	PostgreSQL
Containerization	Docker
Local Development	Docker Compose
Version Control	Git
Code Repository	GitHub
CI/CD Automation	GitHub Actions
Cloud Deployment	Google Cloud Run
AI Development Assistant	GitHub Copilot
Project Management	Jira
Project Documentation	Confluence
Google Cloud Platform will be used to meet the course deployment requirements.

7. System Architecture
The planned application architecture is:

User Browser | v React Frontend | v Node.js / Express API | v PostgreSQL Database

Development and deployment tools:

GitHub Repository | v GitHub Actions | v Docker Container Build | v Google Cloud Run

The application will use separate frontend and backend components.

The database will store product information, French alternatives, and user recommendations.

8. Repository Structure
The planned repository structure is:

expat-essentials-france/
│
├── frontend/
│   └── React application
│
├── backend/
│   └── Node.js / Express API
│
├── database/
│   └── Database scripts and sample data
│
├── docs/
│   └── Technical documentation
│
├── .github/
│   └── workflows/
│       └── CI/CD configuration
│
├── docker-compose.yml
│
├── .gitignore
│
└── README.md
Folders and configuration files will be added as development progresses.

9. Minimum Viable Product (MVP)
The first version of Expat Essentials France will focus on the basic features needed to demonstrate the application.

MVP Goals
 Create a working React homepage
 Create a Node.js / Express backend
 Configure a PostgreSQL database
 Add sample American products
 Add French product alternatives
 Implement product search
 Display product information
 Configure Docker containers
 Test the application locally
 Attempt deployment to Google Cloud
 Update project documentation
Additional features will be developed after the basic application is working.

10. Local Development Setup
The application is planned to run locally using Docker and Docker Compose.

Prerequisites
Install the following tools:

Git
Docker
Docker Compose
Node.js
Visual Studio Code
Clone the Repository
git clone https://github.com/edpowell1967-crypto/expat-essentials-france.git
Open the Project Folder
cd expat-essentials-france
Start the Application
Once Docker configuration is completed:

docker compose up --build
This command is intended to start the application containers.

Note: Local setup instructions will be updated and verified as the MVP is developed.

11. Git and GitHub Workflow
Git and GitHub will be used to manage source code and track development changes.

Development Process
Create a feature branch.
Develop the feature.
Test the changes.
Commit changes with descriptive messages.
Push the branch to GitHub.
Create a pull request.
Review and merge changes into the main branch.
Example Feature Branches
feature/homepage
feature/product-search
feature/database
feature/backend-api
feature/docker-setup
feature/cloud-deployment
Example Commit Messages
Add initial React homepage

Create Express backend API

Configure PostgreSQL database

Add product search functionality

Add Docker configuration

Update README with MVP progress
This process will demonstrate professional version control practices.

12. CI/CD Pipeline
GitHub Actions will be used to automate parts of the development and deployment process.

The planned pipeline includes:

Detect code changes in GitHub.
Install application dependencies.
Run automated tests.
Build Docker images.
Check for build errors.
Deploy the application to Google Cloud Run.
The pipeline will be developed and tested during the project.

13. Google Cloud Deployment
The application will be deployed using Google Cloud Platform.

Planned Deployment
Frontend: Google Cloud Run
Backend: Google Cloud Run
Database: PostgreSQL
The final database hosting configuration will be determined during deployment.

Deployment Status
Status: Pending deployment verification

Application URL: To be added after deployment.

Deployment errors and solutions will be documented during development.

14. AI Integration Strategy
GitHub Copilot will be used as the primary AI development assistant.

AI tools will assist with:

Generating React components
Creating Express API routes
Writing database queries
Creating Docker configurations
Developing GitHub Actions workflows
Writing automated tests
Troubleshooting errors
Improving documentation
All AI-generated code will be reviewed and tested before being added to the project.

AI Development Log
Development Task	AI Tool	Purpose
Frontend development	GitHub Copilot	Assist with React components
Backend development	GitHub Copilot	Assist with API routes
Database development	GitHub Copilot	Assist with SQL queries
Docker setup	GitHub Copilot	Assist with configuration
Testing	GitHub Copilot	Assist with test development
Documentation	GitHub Copilot / ChatGPT	Assist with documentation
This table describes planned AI usage and will be updated to record actual development activities.

15. Agile Project Management
Jira will be used to organize and manage project development.

The project will follow an Agile approach using:

Epics
User Stories
Tasks
Sprint Planning
Sprint Reviews
Progress Tracking
Time Tracking
Sprint 1: MVP Development
Planned tasks include:

Create homepage
Configure backend
Configure database
Add sample products
Implement search
Configure Docker
Attempt cloud deployment
Jira Project
Project URL: To be added.

16. Confluence Documentation
Confluence will be used to document project requirements, technical decisions, and development progress.

Planned documentation includes:

Project Overview
Application Requirements
System Architecture
Product Backlog
Sprint Planning
API Documentation
Database Design
Testing Results
Deployment Documentation
AI Development Log
Confluence Space
Space URL: To be added.

17. Testing Strategy
The application will be tested throughout development.

Planned Testing
Frontend Testing

Verify that pages load correctly.
Test product search.
Test product categories.
Backend Testing

Test API endpoints.
Verify database connections.
Check error handling.
Database Testing

Verify product records.
Test product searches.
Verify data updates.
Deployment Testing

Verify Docker builds.
Test application containers.
Test Google Cloud deployment.
Testing results will be documented as development progresses.

18. Future Enhancements
After the MVP is completed, additional features may include:

User registration and login
Product ratings and reviews
Community discussion features
Advanced product filtering
AI-powered product recommendations
Product availability updates
Shopping guides
Mobile-friendly improvements
Optional affiliate marketing integration
These features are outside the initial MVP scope.

19. Project Resources
GitHub Repository
Expat Essentials France Repository

Google Cloud Deployment
URL: Pending

Jira Project
URL: Pending

Confluence Documentation
URL: Pending

20. Project Status
Current Phase: MVP Development

Development Checklist
 Define project idea
 Identify target users
 Select technology stack
 Create GitHub repository
 Define MVP requirements
 Complete frontend development
 Complete backend development
 Configure PostgreSQL
 Implement product search
 Complete Docker configuration
 Test application
 Attempt Google Cloud deployment
 Complete MVP documentation
21. Project Author
Ed Powell

Expat Essentials France

College Capstone Project

22. Project Vision
The long-term goal of Expat Essentials France is to create a helpful community resource for Americans living in France.

The application will begin with product searches and recommendations and may later expand into other resources that make living abroad easier.

The project also provides an opportunity to practice full-stack development, cloud deployment, automated testing, version control, and Agile project management.
