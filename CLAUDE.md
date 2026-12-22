# WatchOrNot — Project Instructions

## 1. Project Overview

**Project Name:** WatchOrNot

**Tagline:** Discover. Review. Discuss. Decide.

**Project Type:** Full-stack movie discovery and review platform.

WatchOrNot is a modern movie discovery and community review platform where users can discover movies, explore movie details, rate films, write reviews, maintain personal watchlists and interact with other movie enthusiasts.

The platform should combine the discovery experience of IMDb with the community-oriented experience of Letterboxd.

The goal is to build a production-oriented, responsive and visually polished full-stack web application.

---

## 2. Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Router
- Axios or Fetch API

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication

### Database
- PostgreSQL
- Django ORM

### External API
- TMDB API for movie information, posters, backdrops, genres, cast and movie search.

### Development Tools
- Git
- GitHub
- Claude Code
- VS Code

### Deployment
- Frontend: Vercel
- Backend: Render or another suitable Python hosting provider
- Database: Managed PostgreSQL

---

## 3. Design Philosophy

The website should have a premium cinematic dark theme.

### Visual Direction
- Deep black and charcoal backgrounds.
- Subtle gradients.
- Attractive movie posters and backdrops.
- Modern typography.
- Smooth hover effects.
- Subtle transitions and animations.
- Clean spacing and consistent alignment.
- Rounded cards and modern components.
- Responsive design across desktop, tablet and mobile.

Avoid generic templates and excessive gradients.

The website should feel like a professionally designed movie platform rather than a basic college project.

### UI Principles
- Consistent design system.
- Reusable components.
- Accessible contrast and readable text.
- Proper loading states.
- Empty states.
- Error messages.
- Responsive navigation.

---

## 4. Core Website Pages

1. Home Page
2. Explore Movies
3. Movie Details
4. Search Results
5. Login
6. Registration
7. User Profile
8. Watchlist
9. Review and Community Sections
10. About Page

---

## 5. Core Features

### Movie Discovery
- Trending movies.
- Popular movies.
- Top-rated movies.
- Upcoming movies.
- Genre-based discovery.
- Search movies.
- Filtering and sorting.

### Movie Details
- Movie title.
- Poster and backdrop.
- Overview.
- Release date.
- Runtime.
- Genres.
- Cast and director.
- Community rating.
- User reviews.
- Similar movies.

### User Authentication
- User registration.
- Login and logout.
- JWT-based authentication.
- Protected pages.
- Profile editing.

### Review System
- Write movie reviews.
- Rate movies out of 10.
- Edit personal reviews.
- Delete personal reviews.
- Display community reviews.
- Calculate average user ratings.

### Watchlist
- Add movies to watchlist.
- Remove movies.
- Mark movies as watched.
- Organize personal movie collection.

### Community
- Like reviews.
- Comment on reviews.
- View user profiles.
- View other users' reviews.

---

## 6. Database Models

Initial database design:

### User
- id
- username
- email
- password
- bio
- profile_picture
- date_joined

### Movie
- id
- tmdb_id
- title
- overview
- poster_path
- backdrop_path
- release_date
- original_language

### Review
- id
- user_id
- movie_id
- rating
- review_text
- created_at
- updated_at

### Watchlist
- id
- user_id
- movie_id
- status
- created_at

### ReviewLike
- id
- user_id
- review_id
- created_at

### Comment
- id
- user_id
- review_id
- content
- created_at

### Genre
- id
- name

The database structure can be refined during backend development.

Use appropriate foreign keys, unique constraints and indexes.

---

## 7. Project Development Plan

The entire project must be developed in exactly 10 major steps.

1. Project foundation and environment setup.
2. Frontend design system and UI.
3. Homepage and movie discovery.
4. TMDB API integration.
5. Backend and database architecture.
6. Authentication and user profiles.
7. Movie reviews and rating system.
8. Watchlist and community features.
9. Integration, testing and optimization.
10. Deployment and final polish.

Do not skip steps or implement future-stage features prematurely.

---

## 8. Development Rules for Claude Code

These instructions are mandatory.

1. Work on only one development step at a time.
2. Never start the next step without explicit user approval.
3. Before implementing a step, explain what will be built and which files will be created or modified.
4. Inspect the existing project before making changes.
5. Do not overwrite existing working code unnecessarily.
6. Use clean, modular and reusable code.
7. Follow standard React, TypeScript and Django conventions.
8. Keep frontend and backend responsibilities separate.
9. Use environment variables for API keys, database credentials and secrets.
10. Never expose secret keys in frontend source code or GitHub.
11. Add proper error handling and validation.
12. Avoid unnecessary dependencies.
13. Do not create fake movie data when real TMDB data is available.
14. Do not leave unfinished placeholder functionality without informing the user.
15. Test implemented functionality before declaring a step complete.
16. Maintain consistent UI and design across all pages.
17. Update documentation when architecture or configuration changes.

---

## 9. Development Workflow

For every step, follow this process:

**Before implementation:**
- Explain the objective.
- Inspect existing files.
- Present the proposed changes.
- Identify dependencies.

**During implementation:**
- Implement only the current step.
- Keep code organized.
- Avoid unrelated modifications.

**After implementation:**
- Run relevant tests.
- Check for errors.
- Explain files created or modified.
- Explain how to run and verify the functionality.
- Mention known limitations.
- Commit the step's work to Git (one commit per completed step, e.g. `Step 1: Project foundation and environment setup`). Never commit `.env` files or other secrets.

**Completion rule:**

After finishing each step, STOP and wait for explicit user approval before proceeding.

Do not automatically continue to the next step.

---

## 10. Final Project Objective

Build a fully functional, responsive and production-oriented movie review platform.

The final application should have:
- A premium cinematic interface.
- Real movie information through TMDB.
- A working Django REST API.
- Persistent PostgreSQL storage.
- Secure user authentication.
- Functional reviews and ratings.
- Personal watchlists.
- Community interactions.
- Proper testing and deployment.

Prioritize functionality, maintainability, security and user experience over unnecessary complexity.

**Remember: Build systematically, test every step and never rush the architecture.**