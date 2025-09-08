# Common Development Tasks in this T3 Monorepo

This document provides a quick reference for common development tasks within this monorepo.

## 🚀 Getting Started

*   **Install Dependencies**: `pnpm install`
*   **Copy Environment Variables**: `cp .env.example .env`
*   **Start All Dev Servers**: `pnpm dev`
*   **Start Web App (Next.js)**: `pnpm dev:web`
*   **Start Mobile App (Expo)**: `pnpm dev:mobile`

## 🗄️ Database Operations (Prisma)

*   **Push Schema to Database**: `pnpm db:push`
*   **Open Prisma Studio**: `pnpm db:studio`
*   **Generate Prisma Client**: `pnpm db:generate` (usually run automatically after `pnpm install`)

## 🧪 Testing

*   **Run All Tests**: `pnpm test`
*   **Run Tests for a Specific Package/App**:
    *   `pnpm test --filter=@acme/ui`
    *   `pnpm test --filter=web`

## 🧹 Code Quality

*   **Lint All Projects**: `pnpm lint`
*   **Format Code**: `pnpm format`

## 📦 Package Management

*   **Add a New Dependency to a Package/App**:
    Navigate to the specific `package.json` directory (e.g., `packages/ui` or `apps/web`) and run:
    ```bash
    pnpm add <package-name>
    pnpm add -D <dev-package-name>
    ```
    Then run `pnpm install` from the root to ensure symlinks are updated.

*   **Remove a Dependency**:
    Navigate to the specific `package.json` directory and run:
    ```bash
    pnpm remove <package-name>
    ```
    Then run `pnpm install` from the root.

## 🛠️ Building

*   **Build All Projects**: `pnpm build`
*   **Build a Specific Project**:
    *   `pnpm build --filter=web`
    *   `pnpm build --filter=mobile`

## 🗑️ Cleaning

*   **Clean All Projects (remove `node_modules`, `.turbo`, `dist`)**: `pnpm clean`

## 💡 Troubleshooting

*   **TypeScript Errors**: If you encounter TypeScript errors, try running `pnpm type-check` to get detailed output. Sometimes a `pnpm rebuild` (which includes `pnpm install` and `pnpm db:generate`) can resolve stale type issues.
*   **Dependency Issues**: If packages aren't resolving correctly, try `pnpm clean` followed by `pnpm install`.