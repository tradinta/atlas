# Architecture Decision Log

## ADR 001: Use TypeScript
*   **Context**: The project requires high maintainability and is intended to be "production-grade".
*   **Decision**: Use TypeScript instead of vanilla JavaScript.
*   **Consequences**: Adds build step, but significantly improves refactoring safety and developer experience (IntelliSense).

## ADR 002: Logical Multi-Tenancy (Shared Database)
*   **Context**: Supporting multiple tenants efficiently without provisioning new infrastructure for each.
*   **Decision**: Use a single MongoDB database with `tenantId` fields on all resources.
*   **Consequences**:
    *   *Pros*: Easier migrations, lower cost.
    *   *Cons*: Risk of data leak if `tenantId` is forgotten in query. (Mitigated by Repository pattern).

## ADR 003: Redis for Caching and Sessions
*   **Context**: Need performance for hot paths and rate limiting.
*   **Decision**: Use Redis.
*   **Consequences**: Adds infrastructure dependency, but essential for scalable auth and rate limiting.

## ADR 004: Express over NestJS
*   **Context**: Need to demonstrate "Engineering Gravity" by building architecture from scratch rather than relying on a framework's magic, to show understanding of the underlying principles.
*   **Decision**: Use Express with a fastidiously manual clean architecture.
*   **Consequences**: More boilerplate code to write (DI, layering), but demonstrates deeper understanding.
