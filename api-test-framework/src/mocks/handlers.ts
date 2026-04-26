import { http, HttpResponse } from 'msw';

/**
 * Default Mock Handlers
 * Junior explanation: These are the "fake" responses MSW will give when your test asks the API.
 * You can add more handlers here or override them in individual tests.
 */
export const handlers = [
  // Example: when test does GET /users, return fake users
  http.get('*/users', () => {
    return HttpResponse.json([
      { id: 1, name: 'Mock User One' },
      { id: 2, name: 'Mock User Two' },
    ]);
  }),

  // Example: fake POST /posts
  http.post('*/posts', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({ id: 999, ...body }, { status: 201 });
  }),
];