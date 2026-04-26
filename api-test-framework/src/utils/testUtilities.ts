/**
 * Common test helper functions
 * Junior explanation: Small reusable functions so your tests stay clean and readable.
 */
export const expectApiSuccess = (response: any, expectedStatus = 200) => {
  expect(response.status).toBe(expectedStatus);
  expect(response.data).toBeDefined(); // make sure we actually got data
};

export const expectApiError = (error: any, expectedStatus: number) => {
  expect(error.response?.status).toBe(expectedStatus);
};