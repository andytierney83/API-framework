import { api } from '../utils/apiClient';
import { dataGenerator } from '../utils/dataGenerator';
import { createTestServer } from '../utils/mockHelpers';
import { expectApiSuccess } from '../utils/testUtils';
import { handlers } from '../mocks/handlers';

// Create the mock server once for this test file
const server = createTestServer();

describe('API Testing Example - Users & Posts', () => {
  // Runs ONCE before all tests in this file
  beforeAll(() => {
    // Junior explanation: Start the fake server so tests don't hit real internet
    server.listen({ onUnhandledRequest: 'error' });
    console.log('🚀 Mock server started for this test file');
  });

  // Runs before EACH test
  beforeEach(() => {
    // Reset any changes we made to mocks during a test
    server.resetHandlers();
  });

  // Runs ONCE after all tests finish
  afterAll(() => {
    server.close();
    console.log('🛑 Mock server stopped');
  });

  it('should fetch users using the real API', async () => {
    const response = await api.get('/users');
    expectApiSuccess(response);
    expect(Array.isArray(response.data)).toBe(true);
  });

  it('should create a new post using fake data from our generator', async () => {
    const fakePost = dataGenerator.generatePost(); // ← reusable faker data!

    const response = await api.post('/posts', fakePost);
    expectApiSuccess(response, 201); // 201 = created
    expect(response.data.title).toBe(fakePost.title);
  });

  it('should use a custom mock when we override handlers', async () => {
    // Override just for this one test
    server.use(
      handlers[0], // keep default users handler
      http.get('*/special-endpoint', () => {
        return HttpResponse.json({ message: 'This is a custom mock!' });
      })
    );

    const response = await api.get('/special-endpoint');
    expect(response.data.message).toBe('This is a custom mock!');
  });
});