import { api } from '../utils/apiClient';
import { expectApiSuccess } from '../utils/testUtils';

describe('SWAPI - Root Endpoint', () => {
  it('should return available resources when calling base URL', async () => {
    const response = await api.get('');
    expectApiSuccess(response);

    const data = response.data;
    expect(data).toHaveProperty('people');
    expect(data).toHaveProperty('planets');
    expect(data).toHaveProperty('starships');
    expect(data).toHaveProperty('films');
    expect(data.films).toContain('/films'); // should be a relative URL
  });
});