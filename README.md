# T3 Monorepo with Expo and Next.js

This is a full-stack TypeScript monorepo built with the T3 Stack principles, designed for building robust web and mobile applications. It leverages Next.js for the web frontend, Expo (React Native) for the mobile frontend, and a shared tRPC API with Prisma for database interactions.

## Tech Stack

*   **Frameworks**: React (Next.js for web, React Native with Expo for mobile)
*   **Language**: TypeScript
*   **Monorepo Management**: Turborepo with pnpm
*   **API Layer**: tRPC
*   **Database ORM**: Prisma (PostgreSQL)
*   **Authentication**: Clerk
*   **Styling**: Tailwind CSS
*   **UI Components**: Shared `@acme/ui` package
*   **Icons**: `lucide-react`
*   **Data Fetching**: `@tanstack/react-query`
*   **Validation**: Zod

## Project Structure

The monorepo is organized into `apps/` and `packages/`:

*   **`apps/`**: Contains the individual applications.
    *   `apps/web`: Next.js web application.
    *   `apps/mobile`: Expo React Native mobile application.
*   **`packages/`**: Contains shared code and utilities.
    *   `packages/api`: tRPC API definitions and routers.
    *   `packages/auth`: Authentication configuration (NextAuth.js integration).
    *   `packages/db`: Prisma database client and schema.
    *   `packages/ui`: Reusable UI components built with Tailwind CSS.
    *   `packages/validators`: Zod schemas for data validation.

## Getting Started

To set up and run the project locally, follow these steps:

1.  **Install Dependencies**:
    ```bash
    pnpm install
    ```

2.  **Environment Variables**:
    Copy the `.env.example` file to `.env` in the root directory and fill in the required environment variables (e.g., database URL, Clerk keys).

    ```bash
    cp .env.example .env
    ```

3.  **Database Setup**:
    Push your Prisma schema to your database and generate the Prisma client.
    ```bash
    pnpm db:push
    pnpm db:generate
    ```
    You can also open Prisma Studio to view your database:
    ```bash
    pnpm db:studio
    ```

4.  **Run Development Servers**:
    You can run all applications in development mode concurrently:
    ```bash
    pnpm dev
    ```
    Or run specific applications:
    ```bash
    pnpm dev:web
    pnpm dev:mobile
    ```

5.  **Run Tests**:
    ```bash
    pnpm test
    ```

## Linting and Formatting

*   **Lint**:
    ```bash
    pnpm lint
    ```
*   **Format**:
    ```bash
    pnpm format
    ```

## Building for Production

To build all applications for production:
```bash
pnpm build