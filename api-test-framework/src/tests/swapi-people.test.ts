import { api } from '../utils/apiClient';
import { dataGenerator } from '../utils/dataGenerator';
import { createTestServer } from '../utils/mockHelpers';
import { expectApiSuccess } from '../utils/testUtils';
import { http, HttpResponse } from 'msw';

/**
 * SWAPI People Tests
 * Junior explanation: This file tests the /people endpoint from Star Wars API.
 * We test both real calls and mocked responses.
 */
const server = createTestServer();

describe('SWAPI - People (Characters)', () => {
  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' });
    console.log('🚀 Mock server started for People tests');
  });

  beforeEach(() => {
    server.resetHandlers();
  });

  afterAll(() => {
    server.close();
  });

  it('should fetch the list of people (real API)', async () => {
    const response = await api.get('/people');
    expectApiSuccess(response);
    expect(response.data.count).toBeGreaterThan(0);
    expect(Array.isArray(response.data.results)).toBe(true);
    expect(response.data.results[0]).toHaveProperty('name');
  });

  it('should get a specific person by ID (real API)', async () => {
    const lukeId = 1; // Luke Skywalker
    const response = await api.get(`/people/${lukeId}`);
    expectApiSuccess(response);
    expect(response.data.name).toBe('Luke Skywalker');
    expect(response.data.height).toBeDefined();
    expect(response.data.films.length).toBeGreaterThan(0);
  });

  it('should search for a person using generated search term', async () => {
    // Use faker to generate a realistic search term (e.g. part of a name)
    const searchTerm = dataGenerator.generateUser().name.split(' ')[0]; // take first name
    const response = await api.get(`/people/?search=${searchTerm}`);

    expectApiSuccess(response);
    // SWAPI returns count and results even if empty
    expect(response.data.results).toBeDefined();
  });

  it('should use a mocked response for /people (no real network call)', async () => {
    // Override the handler just for this test
    server.use(
      http.get('*/people', () => {
        return HttpResponse.json({
          count: 1,
          next: null,
          previous: null,
          results: [
            {
              name: 'Mock Darth Vader',
              height: '202',
              mass: '136',
              gender: 'male',
            },
          ],
        });
      })
    );

    const response = await api.get('/people');
    expectApiSuccess(response);
    expect(response.data.results[0].name).toContain('Darth Vader');
  });

  it('should handle 404 when person ID does not exist', async () => {
    try {
      await api.get('/people/99999'); // invalid ID
    } catch (error: any) {
      expect(error.response?.status).toBe(404);
      console.log('✅ Correctly received 404 for non-existent person');
    }
  });
});