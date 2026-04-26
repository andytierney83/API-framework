import { api } from '../utils/apiClient';
import { createTestServer } from '../utils/mockHelpers';
import { expectApiSuccess } from '../utils/testUtils';
import { http, HttpResponse } from 'msw';

const server = createTestServer();

describe('SWAPI - Planets', () => {
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  beforeEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should fetch all planets and verify pagination structure', async () => {
    const response = await api.get('/planets');
    expectApiSuccess(response);

    const data = response.data;
    expect(data.count).toBeGreaterThan(50); // there are quite a few planets
    expect(data.next).toBeDefined(); // SWAPI uses pagination
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results[0]).toHaveProperty('name');
    expect(data.results[0]).toHaveProperty('climate');
  });

  it('should get a specific planet by ID (Tatooine)', async () => {
    const response = await api.get('/planets/1');
    expectApiSuccess(response);
    expect(response.data.name).toBe('Tatooine');
    expect(response.data.terrain).toContain('desert');
    expect(response.data.residents.length).toBeGreaterThan(0); // links to people
  });

  it('should mock a planet response with custom data', async () => {
    server.use(
      http.get('*/planets/999', () => {
        return HttpResponse.json({
          name: 'Mock Planet X',
          climate: 'temperate',
          terrain: 'mountains, forests',
          population: '420000',
        });
      })
    );

    const response = await api.get('/planets/999');
    expect(response.data.name).toBe('Mock Planet X');
    expect(response.data.population).toBe('420000');
  });
});