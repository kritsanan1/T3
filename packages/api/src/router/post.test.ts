import { appRouter, type AppRouter } from '../root';
import { createTRPCContext } from '../context';
import { inferProcedureInput } from '@trpc/server';
import { db } from '@acme/db';
import { PrismaClient } from '@prisma/client'; // Import PrismaClient for better typing

// Mock the database client
jest.mock('@acme/db', () => ({
  db: {
    post: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    user: {
      findUnique: jest.fn(),
      upsert: jest.fn(),
    },
  },
}));

// Explicitly type the mocked db object to include Jest's mock functions
type MockedPrismaClient = {
  post: {
    findMany: jest.MockedFunction<PrismaClient['post']['findMany']>;
    findUnique: jest.MockedFunction<PrismaClient['post']['findUnique']>;
    create: jest.MockedFunction<PrismaClient['post']['create']>;
    delete: jest.MockedFunction<PrismaClient['post']['delete']>;
  };
  user: {
    findUnique: jest.MockedFunction<PrismaClient['user']['findUnique']>;
    upsert: jest.MockedFunction<PrismaClient['user']['upsert']>;
  };
};

const mockDb = db as unknown as MockedPrismaClient;

describe('postRouter', () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  let mockContext: Awaited<ReturnType<typeof createTRPCContext>>;

  beforeEach(async () => {
    // Reset mocks before each test
    jest.clearAllMocks();

    // Create a mock context for unauthenticated calls
    mockContext = {
      userId: null,
      db: mockDb,
    } as any; // Cast to any to simplify mocking for now

    caller = appRouter.createCaller(mockContext);
  });

  describe('getAll', () => {
    it('should return all posts', async () => {
      const mockPosts = [
        { id: '1', title: 'Test Post 1', content: 'Content 1', createdAt: new Date(), authorId: 'user1', author: { name: 'User One', email: 'user1@example.com' } },
        { id: '2', title: 'Test Post 2', content: 'Content 2', createdAt: new Date(), authorId: 'user2', author: { name: 'User Two', email: 'user2@example.com' } },
      ];
      mockDb.post.findMany.mockResolvedValue(mockPosts);

      const posts = await caller.post.getAll();
      expect(posts).toEqual(mockPosts);
      expect(mockDb.post.findMany).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });
    });
  });

  describe('getById', () => {
    it('should return a post by ID', async () => {
      const mockPost = { id: '1', title: 'Test Post', content: 'Content', createdAt: new Date(), authorId: 'user1', author: { name: 'User One', email: 'user1@example.com' } };
      mockDb.post.findUnique.mockResolvedValue(mockPost);

      const input: inferProcedureInput<AppRouter['post']['getById']> = { id: '1' };
      const post = await caller.post.getById(input);
      expect(post).toEqual(mockPost);
      expect(mockDb.post.findUnique).toHaveBeenCalledWith({
        where: { id: '1' },
        include: {
          author: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });
    });

    it('should return null if post not found', async () => {
      mockDb.post.findUnique.mockResolvedValue(null);

      const input: inferProcedureInput<AppRouter['post']['getById']> = { id: 'nonexistent' };
      const post = await caller.post.getById(input);
      expect(post).toBeNull();
    });
  });

  describe('create', () => {
    beforeEach(async () => {
      // Re-create caller with an authenticated user for protected procedures
      mockContext = {
        userId: 'clerk_test_user_id',
        db: mockDb,
      } as any;
      caller = appRouter.createCaller(mockContext);
    });

    it('should create a new post for an authenticated user', async () => {
      const mockUser = { id: 'db_user_id', clerkId: 'clerk_test_user_id', email: 'test@example.com', name: 'Test User' };
      const newPostInput: inferProcedureInput<AppRouter['post']['create']> = {
        title: 'New Post',
        content: 'New post content',
      };
      const createdPost = { ...newPostInput, id: 'new_post_id', authorId: mockUser.id, createdAt: new Date() };

      mockDb.user.upsert.mockResolvedValue(mockUser);
      mockDb.post.create.mockResolvedValue(createdPost);

      const result = await caller.post.create(newPostInput);
      expect(result).toEqual(createdPost);
      expect(mockDb.user.upsert).toHaveBeenCalledWith({
        where: { clerkId: 'clerk_test_user_id' },
        update: {},
        create: {
          clerkId: 'clerk_test_user_id',
          email: '',
          name: '',
        },
      });
      expect(mockDb.post.create).toHaveBeenCalledWith({
        data: {
          ...newPostInput,
          authorId: mockUser.id,
        },
      });
    });

    it('should throw UNAUTHORIZED if user is not authenticated', async () => {
      // Create caller with unauthenticated context
      const unauthedCaller = appRouter.createCaller({ userId: null, db: mockDb } as any);
      const newPostInput: inferProcedureInput<AppRouter['post']['create']> = {
        title: 'New Post',
        content: 'New post content',
      };

      await expect(unauthedCaller.post.create(newPostInput)).rejects.toThrow('UNAUTHORIZED');
    });
  });

  describe('delete', () => {
    beforeEach(async () => {
      mockContext = {
        userId: 'clerk_test_user_id',
        db: mockDb,
      } as any;
      caller = appRouter.createCaller(mockContext);
    });

    it('should delete a post if the user is the author', async () => {
      const mockUser = { id: 'db_user_id', clerkId: 'clerk_test_user_id', email: 'test@example.com', name: 'Test User' };
      const postToDelete = { id: 'post_to_delete', title: 'My Post', content: 'Content', authorId: mockUser.id, createdAt: new Date() };

      mockDb.user.findUnique.mockResolvedValue(mockUser);
      mockDb.post.delete.mockResolvedValue(postToDelete);

      const input: inferProcedureInput<AppRouter['post']['delete']> = { id: 'post_to_delete' };
      const result = await caller.post.delete(input);
      expect(result).toEqual(postToDelete);
      expect(mockDb.post.delete).toHaveBeenCalledWith({
        where: {
          id: 'post_to_delete',
          authorId: mockUser.id,
        },
      });
    });

    it('should throw an error if user is not found', async () => {
      mockDb.user.findUnique.mockResolvedValue(null);

      const input: inferProcedureInput<AppRouter['post']['delete']> = { id: 'post_to_delete' };
      await expect(caller.post.delete(input)).rejects.toThrow('User not found');
    });

    it('should throw UNAUTHORIZED if user is not authenticated', async () => {
      const unauthedCaller = appRouter.createCaller({ userId: null, db: mockDb } as any);
      const input: inferProcedureInput<AppRouter['post']['delete']> = { id: 'post_to_delete' };

      await expect(unauthedCaller.post.delete(input)).rejects.toThrow('UNAUTHORIZED');
    });
  });
});