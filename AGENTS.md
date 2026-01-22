# AGENTS.md

Instructions for AI coding assistants working on this project.

## Code Organization

- Use feature-based folder structure
- Keep modules loosely coupled
- Prefer composition over inheritance
- One exported function/class per file

## Naming Conventions

- Use descriptive variable names (no single letters except loop indices)
- Boolean variables should start with `is`, `has`, `can`, `should`
- Function names should be verbs describing the action
- Avoid abbreviations unless universally understood

## Error Handling

- Create specific error classes for different failure modes
- Include error codes for programmatic handling
- Provide actionable error messages for users
- Log full stack traces in development, sanitized messages in production

## Database Patterns

- Use transactions for multi-step operations
- Implement optimistic locking for concurrent updates
- Index frequently queried columns
- Use soft deletes instead of hard deletes

## API Guidelines

- Validate request bodies against schemas
- Return consistent error response format
- Include request IDs in responses for debugging
- Implement rate limiting on public endpoints
