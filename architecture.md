
# Summary

You are going to build a personal web based application.
I will use it to record the events when I read books, watch movies, listen to music, etc.

These are the main features I want to implement.

## Fetching the images of the objects I want to record
Fetching the images of the objects I want to record. For example, when I watched a movie "Fight Club", I want to fetch the image of the movie.

## Suggest the next object to watch/read/listen
Based on the history, the app is going to suggest the next object to watch/read/listen.

For example, if I watch comedy shows often, the app is going to suggest the next comedy show to watch.

# Technology Stack

Make sure to use FREE technology stack. I am willing to make this app as personal, and don't want to spent extra money.

## Frontend
- **React/Next.js** - Excellent for dynamic UIs, server-side rendering for SEO, and built-in API routes
- **TypeScript** - Type safety for better development experience
- **Tailwind CSS** - Efficient styling with responsive design
- **React Query/TanStack Query** - Efficient API state management and caching

## Backend
- **Node.js with Express/Fastify** or **Python with FastAPI**
- **PostgreSQL** (Supabase or Neon Free Tier) - Excellent for structured data, user activities, and complex queries for recommendations

## External APIs (Free Tiers)
- **TMDB API** - Movie/TV show metadata and images (Free for non-commercial use)
- **Google Books API** - Book information and covers (Free quota)
- **Spotify/Last.fm APIs** - Music metadata (Free developer tiers)
- **OMDB API** - Additional movie data backup (Free tier available)

## Infrastructure
- **Docker** - Containerization for consistent deployment
- **Vercel/Netlify** (frontend) + **Render** (backend - Free Tier)

# Security Architecture

## Authentication & Authorization
- **JWT tokens** with short expiration (15-30 min) + refresh tokens
- **HTTP-only cookies** for token storage (prevent XSS)
- **Multi-factor authentication** for enhanced security
- **Rate limiting** on auth endpoints

## Data Protection
- **Encrypt sensitive data** at rest using AES-256
- **Hash passwords** with bcrypt/Argon2
- **Use HTTPS everywhere** with TLS 1.3
- **Database encryption** for personal preferences and viewing history

## API Security
- **Input validation** with schemas (Joi/Zod)
- **SQL injection protection** with parameterized queries
- **CORS configuration** with specific allowed origins
- **Request size limits** to prevent DoS attacks
- **API key rotation** for external services

## External API Integration
- **Store API keys in environment variables**
- **Use API proxies** to hide keys from frontend
- **Implement retry logic** with exponential backoff
- **Cache API responses** to minimize external calls

## Infrastructure Security
- **Container security** - scan images for vulnerabilities
- **Environment separation** (dev/staging/prod)
- **Security headers** - CSP, HSTS, X-Frame-Options
- **Regular dependency updates** and vulnerability scanning

## Privacy Compliance
- **Data minimization** - only collect necessary data
- **User consent** for data collection
- **Data export/deletion** capabilities
- **Activity logging** for audit trails

# Architecture & Implementation

## Project Structure
```
my-reading-history/
├── frontend/          # Next.js app
├── backend/           # API server
├── shared/            # Types and utilities
├── database/          # Migrations and seeds
└── docker-compose.yml # Development setup
```

## Architecture Patterns
- **Clean Architecture** - Separate domain logic from infrastructure
- **Repository Pattern** - Abstract database operations
- **Service Layer** - Business logic separation
- **Event-Driven** - For recommendation updates and notifications

## Database Schema
- **Users** - Authentication and preferences
- **MediaItems** - Books, movies, music with metadata
- **UserActivities** - Reading/watching events with timestamps
- **Recommendations** - Generated suggestions with scores
- **Categories/Genres** - For content classification

## Development Workflow
- **Git hooks** with pre-commit linting and testing
- **Environment-specific configs** (.env files)
- **Database migrations** with version control
- **API documentation** with OpenAPI/Swagger
- **Testing strategy** - Unit, integration, and E2E tests

## Performance Optimization
- **Database indexing** on frequently queried fields
- **Image optimization** with WebP format and lazy loading
- **API response caching** with appropriate TTL
- **Pagination** for large data sets
- **Background jobs** for recommendation generation




