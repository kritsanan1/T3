import { createPostSchema } from './post';

describe('createPostSchema', () => {
  it('should validate a correct post input', () => {
    const validPost = {
      title: 'My First Post',
      content: 'This is the content of my first post.',
    };
    expect(() => createPostSchema.parse(validPost)).not.toThrow();
  });

  it('should throw an error for missing title', () => {
    const invalidPost = {
      content: 'This is the content of my first post.',
    };
    expect(() => createPostSchema.parse(invalidPost)).toThrow('Title is required');
  });

  it('should throw an error for missing content', () => {
    const invalidPost = {
      title: 'My First Post',
    };
    expect(() => createPostSchema.parse(invalidPost)).toThrow('Content is required');
  });

  it('should throw an error for title too long', () => {
    const invalidPost = {
      title: 'a'.repeat(101),
      content: 'Valid content',
    };
    expect(() => createPostSchema.parse(invalidPost)).toThrow('Title too long');
  });

  it('should throw an error for content too long', () => {
    const invalidPost = {
      title: 'Valid title',
      content: 'a'.repeat(1001),
    };
    expect(() => createPostSchema.parse(invalidPost)).toThrow('Content too long');
  });
});