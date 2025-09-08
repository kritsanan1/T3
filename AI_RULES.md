# AI Rules for T3 Monorepo Application

This document outlines the core technologies used in this monorepo and provides guidelines for library usage to maintain consistency and best practices.

## Tech Stack Overview

*   **Frameworks**: React (Next.js for web, React Native with Expo for mobile).
*   **Language**: TypeScript for end-to-end type safety across the entire stack.
*   **Monorepo Management**: Turborepo for efficient build and development workflows, managed with pnpm.
*   **API Layer**: tRPC for building type-safe APIs, ensuring seamless integration between frontend and backend.
*   **Database ORM**: Prisma for interacting with the PostgreSQL database, providing a robust and type-safe data layer.
*   **Authentication**: Clerk for user authentication in both web and mobile applications, with `@acme/auth` for API authentication.
*   **Styling**: Tailwind CSS for a utility-first approach to styling, ensuring responsive and consistent UI.
*   **UI Components**: A shared `@acme/ui` package, built using `class-variance-authority` and `clsx`, for reusable UI elements.
*   **Icons**: `lucide-react` for a comprehensive set of customizable icons.
*   **Data Fetching**: `@tanstack/react-query` for efficient data fetching, caching, and state management.
*   **Validation**: Zod for robust schema validation of API inputs and other data structures.

## Library Usage Rules

To ensure consistency, maintainability, and leverage the strengths of our chosen tech stack, please adhere to the following rules:

1.  **UI Components**:
    *   Always prioritize using components from the `@acme/ui` package.
    *   If a required UI component does not exist, create it within the `@acme/ui` package, following shadcn/ui principles (using `class-variance-authority`, `clsx`, and Tailwind CSS).
    *   Use `lucide-react` for all icons.

2.  **Styling**:
    *   All styling must be done using Tailwind CSS utility classes.
    *   Ensure designs are responsive by utilizing Tailwind's responsive prefixes (e.g., `md:`, `lg:`).

3.  **API Interaction**:
    *   All communication with the backend API must be done via tRPC. Use the `api` client provided by `@trpc/react-query` (or `@trpc/next` for web) to ensure end-to-end type safety.
    *   Define new API procedures and routers within the `@acme/api` package.

4.  **Database Operations**:
    *   Interact with the database exclusively through the Prisma ORM, exposed via the `@acme/db` package.
    *   Avoid direct SQL queries; use Prisma's client methods.

5.  **Authentication**:
    *   For user authentication flows (sign-in, sign-up, user management), use Clerk's components and hooks (`@clerk/nextjs` for web, `@clerk/clerk-expo` for mobile).
    *   The `@acme/auth` package is used for NextAuth.js integration for API authentication purposes.

6.  **Validation**:
    *   All data validation, especially for API inputs and form submissions, must use Zod schemas defined in the `@acme/validators` package.

7.  **Monorepo Structure**:
    *   Respect the existing Turborepo structure: applications reside in `apps/*` and shared code in `packages/*`.
    *   New components should be placed in `src/components/` and pages in `src/pages/` within their respective applications or shared UI package.

8.  **Code Structure**:
    *   Create a new, dedicated file for every new component or hook, no matter how small.
    *   Aim for small, focused components, ideally under 100 lines of code.
    *   Avoid adding new components to existing files.

9.  **Error Handling**:
    *   Allow errors to propagate naturally. Avoid `try/catch` blocks unless specifically requested or for displaying user-friendly messages (e.g., toasts).
    *   Leverage tRPC's error formatting for consistent API error responses.