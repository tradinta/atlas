# AtlasAPI – Production-Grade Multi-Tenant Backend

## Problem Statement
Most SaaS backends start as distinct databases per customer (expensive) or a mixed soup of data (insecure). AtlasAPI demonstrates how to build a **Multi-Tenant Platform** that is:
1.  **Secure**: Tenant data is logically isolated.
2.  **Scalable**: Redis caching and efficient MongoDB indexing.
3.  **Maintainable**: Clean Architecture (Controllers, Services, Repositories).
4.  **Typed**: End-to-end TypeScript.

## System Architecture

### High-Level Design
Request -> Rate Limiter -> Tenant Middleware -> RBAC Middleware -> Controller -> Service -> Repository -> Data Source

### Tech Stack
-   **Runtime**: Node.js (v18+)
-   **Language**: TypeScript (Strict Mode)
-   **Framework**: Express.js (Structured)
-   **Database**: MongoDB (Mongoose)
-   **Cache**: Redis
-   **Security**: Helmet, CORS, JWT (Access + Refresh), SHA-256 (via Bcrypt)

### Data Model (Multi-Tenancy)
We use a **Logical Isolation** strategy. Every resource (User, Project) has a `tenantId`.
*   **Users**: `User { _id, tenantId, email, role, ... }`
*   **Projects**: `Project { _id, tenantId, name, ... }`

**Performance Note**:
All queries utilize compound indexes starting with `tenantId` (e.g., `{ tenantId: 1, email: 1 }`). This ensures that as the DB grows to millions of records, queries only scan the specific tenant's data subset.

### Caching Strategy
Hot paths (like fetching Projects lists) are cached in Redis.
*   **Key Pattern**: `projects:{tenantId}:{page}:{limit}`
*   **TTL**: 5 minutes
*   **Invalidation**: On Create/Update/Delete (Implemented in Service layer).

## Setup & Run

### Prerequisites
-   Node.js & npm
-   MongoDB (running locally or URI)
-   Redis (running locally or URI)

### Installation
```bash
npm install
```

### Configuration
Create a `.env` file:
```env
PORT=3000
DATABASE_URL=mongodb://localhost:27017/atlas-api
REDIS_URL=redis://localhost:6379
JWT_SECRET=super-secret-key-change-this
JWT_ACCESS_EXPIRATION_MINUTES=30
JWT_REFRESH_EXPIRATION_DAYS=30
```

### Start
```bash
# Development
npm run dev

# Build & Start
npm run build
npm start
```

## Security Considerations
1.  **Constraint Isolation**: `tenantId` is injected from the authenticated user's context, NOT the request body, preventing privilege escalation.
2.  **Rate Limiting**: Applied to Auth routes to prevent brute force.
3.  **Secrets**: Managed via `dotenv` and validated with `zod` on startup.
