import { setupServer } from 'msw/node';
import { handlers } from '../mocks/handlers';

/**
 * Mock Server Helper
 * Junior explanation: This is a helper so you don't have to remember the MSW setup code.
 * Just call createTestServer() in your tests when you want to fake the API.
 */
export const createTestServer = (customHandlers: any[] = []) => {
  // Combine default handlers + any you pass in your test
  return setupServer(...handlers, ...customHandlers);
};