import { api } from '../utils/apiClient';
import { dataGenerator } from '../utils/dataGenerator';
import { createTestServer } from '../utils/mockHelpers';
import { expectApiSuccess } from '../utils/testUtils';
import { http, HttpResponse } from 'msw';

const server = createTestServer();

describe('SWAPI - Starships', () => {
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  beforeEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should list starships and check common fields', async () => {
    const response = await api.get('/starships');
    expectApiSuccess(response);

    const firstShip = response.data.results[0];
    expect(firstShip).toHaveProperty('name');
    expect(firstShip).toHaveProperty('model');
    expect(firstShip).toHaveProperty('manufacturer');
    expect(['hyperdrive_rating', 'MGLT']).some((key) => key in firstShip);
  });

  it('should fetch Millennium Falcon (ID 10) and verify pilots', async () => {
    const response = await api.get('/starships/10');
    expectApiSuccess(response);
    expect(response.data.name).toBe('Millennium Falcon');
    expect(response.data.pilots.length).toBeGreaterThan(2); // Han, Chewie, etc.
  });

  it('should generate random starship-like data and use it in a mock', async () => {
    const fakeStarship = {
      name: `Fake ${dataGenerator.generateUser().name}'s Starship`,
      model: 'YT-1300',
      manufacturer: 'Corellian Engineering Corporation',
      cost_in_credits: dataGenerator.generatePost().userId * 100000, // reuse faker logic
    };

    server.use(
      http.get('*/starships/777', () => {
        return HttpResponse.json(fakeStarship);
      })
    );

    const response = await api.get('/starships/777');
    expectApiSuccess(response);
    expect(response.data.name).toContain("Starship");
  });
});