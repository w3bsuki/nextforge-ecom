// Export components
export { MockFeed } from './components/mock-feed';
export { Toolbar } from './components/toolbar';
export { default as Feed, FeedComponent } from './components/feed';

// Mock data for legal pages
export const legal = {
  getPosts: async () => {
    return [
      {
        _slug: 'terms',
        _title: 'Terms of Service',
        description: 'Our terms of service',
        body: {
          plainText: 'These are our terms of service...',
          json: {
            content: [],
            toc: [],
          },
          readingTime: 2,
        },
      },
      {
        _slug: 'privacy',
        _title: 'Privacy Policy',
        description: 'Our privacy policy',
        body: {
          plainText: 'This is our privacy policy...',
          json: {
            content: [],
            toc: [],
          },
          readingTime: 3,
        },
      },
    ];
  },
  getPost: async (slug: string) => {
    const posts = await legal.getPosts();
    return posts.find((post) => post._slug === slug) || null;
  },
};

// Mock data for blog posts
export const blog = {
  getPosts: async () => {
    return [
      {
        _slug: 'hello-world',
        _title: 'Hello World',
        description: 'Our first blog post',
        authors: [
          {
            _title: 'Jane Doe',
            avatar: { url: '', width: 0, height: 0, alt: '', blurDataURL: '' },
            xUrl: '',
          },
        ],
        categories: [{ _title: 'News' }],
        date: new Date().toISOString(),
        image: { url: '', width: 0, height: 0, alt: '', blurDataURL: '' },
      },
    ];
  },
  getPost: async (slug: string) => {
    const posts = await blog.getPosts();
    const post = posts.find((post) => post._slug === slug) || null;

    if (post) {
      return {
        ...post,
        body: {
          plainText: 'This is a blog post...',
          json: {
            content: [],
            toc: [],
          },
          readingTime: 2,
        },
      };
    }

    return null;
  },
  getLatestPost: async () => {
    const posts = await blog.getPosts();
    const post = posts[0];

    if (post) {
      return {
        ...post,
        body: {
          plainText: 'This is a blog post...',
          json: {
            content: [],
            toc: [],
          },
          readingTime: 2,
        },
      };
    }

    return null;
  },
};
