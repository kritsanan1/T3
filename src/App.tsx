import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import { createTRPCReact } from '@trpc/react-query';
import superjson from 'superjson';
import { Rocket, Database, Smartphone, Globe, Code, Zap } from 'lucide-react';

// Mock AppRouter type for demo
type AppRouter = any;

const api = createTRPCReact<AppRouter>();

const queryClient = new QueryClient();
const trpcClient = api.createClient({
  transformer: superjson,
  links: [
    httpBatchLink({
      url: '/api/trpc',
    }),
  ],
});

function MonorepoShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-800/20 to-pink-800/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-30 animate-pulse" />
                <Rocket className="relative w-20 h-20 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              T3 <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Monorepo</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Full-stack TypeScript monorepo with Next.js, Expo, tRPC, Prisma, and Clerk authentication
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 text-white font-medium">
                TypeScript
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 text-white font-medium">
                Turborepo
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 text-white font-medium">
                tRPC
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 text-white font-medium">
                Prisma
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-300">
            A complete full-stack development environment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Next.js Web App */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Globe className="w-12 h-12 text-blue-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Next.js Web App</h3>
              <p className="text-gray-300 mb-6">
                Server-side rendered React application with API routes, authentication, and optimized performance.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• App Router with layouts</li>
                <li>• Clerk authentication</li>
                <li>• Tailwind CSS styling</li>
                <li>• tRPC API integration</li>
              </ul>
            </div>
          </div>

          {/* Expo Mobile App */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Smartphone className="w-12 h-12 text-green-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Expo Mobile App</h3>
              <p className="text-gray-300 mb-6">
                Cross-platform mobile application for iOS and Android with native capabilities.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• React Native with Expo</li>
                <li>• Shared authentication</li>
                <li>• Native navigation</li>
                <li>• Shared API layer</li>
              </ul>
            </div>
          </div>

          {/* Database & API */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Database className="w-12 h-12 text-purple-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Database & API</h3>
              <p className="text-gray-300 mb-6">
                Type-safe database with Prisma ORM and end-to-end type safety with tRPC.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Prisma ORM</li>
                <li>• PostgreSQL database</li>
                <li>• tRPC procedures</li>
                <li>• Zod validation</li>
              </ul>
            </div>
          </div>

          {/* Shared Packages */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Code className="w-12 h-12 text-orange-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Shared Packages</h3>
              <p className="text-gray-300 mb-6">
                Reusable components, utilities, and configurations shared across all applications.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• UI component library</li>
                <li>• Shared validators</li>
                <li>• Database client</li>
                <li>• Authentication config</li>
              </ul>
            </div>
          </div>

          {/* Development Tools */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Zap className="w-12 h-12 text-yellow-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Development Tools</h3>
              <p className="text-gray-300 mb-6">
                Optimized development experience with hot reloading, type checking, and linting.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Turborepo build system</li>
                <li>• ESLint & Prettier</li>
                <li>• TypeScript strict mode</li>
                <li>• Hot module replacement</li>
              </ul>
            </div>
          </div>

          {/* Deployment Ready */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
              <Rocket className="w-12 h-12 text-indigo-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Deployment Ready</h3>
              <p className="text-gray-300 mb-6">
                Production-ready configuration with environment management and CI/CD setup.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Vercel deployment</li>
                <li>• EAS Build for mobile</li>
                <li>• Environment variables</li>
                <li>• Database migrations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Monorepo Architecture
          </h2>
          <p className="text-xl text-gray-300">
            Organized structure for scalable development
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Applications</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">apps/web</div>
                    <div className="text-gray-400 text-sm">Next.js web application</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">apps/mobile</div>
                    <div className="text-gray-400 text-sm">Expo React Native app</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Packages</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-purple-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">packages/api</div>
                    <div className="text-gray-400 text-sm">tRPC API routes</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-pink-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">packages/db</div>
                    <div className="text-gray-400 text-sm">Prisma database client</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-orange-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">packages/ui</div>
                    <div className="text-gray-400 text-sm">Shared UI components</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">packages/auth</div>
                    <div className="text-gray-400 text-sm">Authentication config</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-indigo-400 rounded-full" />
                  <div>
                    <div className="text-white font-medium">packages/validators</div>
                    <div className="text-gray-400 text-sm">Zod validation schemas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Get Started
          </h2>
          <p className="text-xl text-gray-300">
            Quick commands to run your applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Development</h3>
            <div className="space-y-3">
              <div className="bg-black/30 rounded-lg p-3 font-mono text-sm text-gray-300">
                <span className="text-green-400">$</span> pnpm dev
              </div>
              <div className="bg-black/30 rounded-lg p-3 font-mono text-sm text-gray-300">
                <span className="text-green-400">$</span> pnpm dev:web
              </div>
              <div className="bg-black/30 rounded-lg p-3 font-mono text-sm text-gray-300">
                <span className="text-green-400">$</span> pnpm dev:mobile
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Database</h3>
            <div className="space-y-3">
              <div className="bg-black/30 rounded-lg p-3 font-mono text-sm text-gray-300">
                <span className="text-green-400">$</span> pnpm db:push
              </div>
              <div className="bg-black/30 rounded-lg p-3 font-mono text-sm text-gray-300">
                <span className="text-green-400">$</span> pnpm db:studio
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-gray-400">
              Built with ❤️ using the T3 Stack
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <api.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <MonorepoShowcase />
      </QueryClientProvider>
    </api.Provider>
  );
}

export default App;