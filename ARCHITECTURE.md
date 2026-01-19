# AtlasAPI Architecture

## Overview
AtlasAPI is a multi-tenant backend platform designed for scalability, security, and maintainability. It follows a clean architecture pattern to decouple business logic from infrastructure concerns.

## System Design

### High-Level Components
1.  **API Gateway / Load Balancer** (Simulated or Nginx in prod)
2.  **Application Layer** (Node.js/Express)
3.  **Data Layer** (MongoDB)
4.  **Caching Layer** (Redis)

### Layered Architecture
The application is structured into distinct layers:

-   **Interface Layer (Controllers)**: Handles HTTP requests, validation, and serialization.
-   **Service Layer (Business Logic)**: Contains the core business rules and uses Repositories.
-   **Repository Layer (Data Access)**: Abstracts database operations.
-   **Model Layer**: Defines data schemas.

### Multi-Tenancy Strategy
Allowed strategies:
1.  **Logical Separation**: Shared database, tenant_id column/field. (Chosen for this implementation for simplicity and cost-effectiveness).
    *   **Context Propagation**: Middleware extracts `x-tenant-id` or subdomain and stores it in `AsyncLocalStorage`.
    *   **Data Isolation**: All database queries are intercepted or scoped by Repositories to include `{ tenantId: context.getTenantId() }`.

## Data Flow
Request -> Middleware (Auth, Tenant) -> Controller -> Service -> Repository -> Database

## Security
-   **Authentication**: JWT with Access/Refresh token rotation.
-   **Authorization**: RBAC (Role-Based Access Control) enforced at the route/middleware level.
-   **Rate Limiting**: Redis-backed sliding window limiter per tenant/IP.
