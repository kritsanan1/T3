import { type NextPage } from "next";
import Head from "next/head";
import { useUser, SignInButton, SignOutButton, UserButton } from "@clerk/nextjs";
import { Button } from "@acme/ui/button";
import { api } from "~/utils/api";

const Home: NextPage = () => {
  const { user, isSignedIn, isLoaded } = useUser();
  const { data: posts, isLoading } = api.post.getAll.useQuery();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>T3 Monorepo with Clerk</title>
        <meta name="description" content="T3 Monorepo with Expo and Clerk Auth" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-[5rem]">
            T3 <span className="text-blue-600">Monorepo</span>
          </h1>
          
          <div className="flex flex-col items-center gap-4">
            {isSignedIn ? (
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-4">
                  <UserButton afterSignOutUrl="/" />
                  <p className="text-2xl text-gray-600">
                    Hello {user.firstName || user.emailAddresses[0]?.emailAddress}!
                  </p>
                </div>
                <SignOutButton>
                  <Button variant="outline">Sign out</Button>
                </SignOutButton>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className="text-2xl text-gray-600">Welcome!</p>
                <SignInButton mode="modal">
                  <Button>Sign in</Button>
                </SignInButton>
              </div>
            )}
          </div>

          {posts && (
            <div className="mt-8 w-full max-w-2xl">
              <h2 className="text-2xl font-bold mb-4">Posts</h2>
              {isLoading ? (
                <p>Loading posts...</p>
              ) : posts.length === 0 ? (
                <p className="text-gray-600">No posts yet.</p>
              ) : (
                <ul className="space-y-4">
                  {posts.map((post) => (
                    <li key={post.id} className="p-4 border rounded-lg bg-white shadow-sm">
                      <h3 className="font-semibold text-lg">{post.title}</h3>
                      <p className="text-gray-600 mt-2">{post.content}</p>
                      <p className="text-sm text-gray-400 mt-2">
                        Created: {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Home;