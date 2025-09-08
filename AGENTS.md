# AI Agents in this Monorepo

This document outlines how AI agents can interact with and contribute to this T3 Monorepo. The goal is to enable intelligent automation for development tasks, code generation, refactoring, and debugging.

## Principles for AI Agent Interaction

1.  **Clarity and Specificity**: Agents should receive clear, specific instructions to perform tasks.
2.  **Modularity**: Agents should aim to create or modify small, focused files and components, adhering to the monorepo's structure.
3.  **Adherence to Guidelines**: All code generated or modified by agents must follow the established coding guidelines, tech stack rules, and best practices (e.g., Tailwind CSS for styling, tRPC for API, `@acme/ui` for components).
4.  **Completeness**: Agents must deliver fully functional and complete code for any requested feature or change, avoiding placeholders or partial implementations.
5.  **Transparency**: Changes made by agents should be easily reviewable and understandable by human developers.
6.  **Error Handling**: Agents should allow errors to propagate naturally, focusing on core functionality unless explicit error handling is requested.

## How Agents Can Contribute

*   **Feature Development**: Generate new components, pages, API routes, or database schemas based on user requirements.
*   **Refactoring**: Identify and refactor large files or complex logic into smaller, more manageable units.
*   **Bug Fixing**: Analyze error reports and logs to propose and implement fixes.
*   **Testing**: Generate unit or integration tests for new or existing code.
*   **Documentation**: Create or update documentation files (like this one!) based on the codebase.
*   **Dependency Management**: Suggest and implement dependency updates or installations.

## Monorepo Specific Considerations for Agents

*   **Shared Packages**: When creating new UI components, they should reside in `packages/ui`. New API procedures in `packages/api`, validation schemas in `packages/validators`, etc.
*   **Type Safety**: Agents should prioritize maintaining end-to-end type safety across the monorepo, leveraging TypeScript, tRPC, Prisma, and Zod.
*   **Styling**: Always use Tailwind CSS utility classes for styling.
*   **Authentication**: Utilize Clerk for user authentication flows.
*   **Database**: Interact with the database exclusively via Prisma.

By following these guidelines, AI agents can become powerful assistants in maintaining and evolving this T3 Monorepo.