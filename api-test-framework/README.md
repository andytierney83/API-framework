# API Testing Framework – Jest + TypeScript + Node.js

A complete, reusable, and easy-to-understand **API testing framework** built with **Jest**, **TypeScript**, and **Node.js**.  
It includes API client, powerful mocking with MSW, test data generation with Faker, and clear Jest hooks.

This framework is perfect for testing any REST API — including the **Star Wars SWAPI** (`https://swapi.info/api`).

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit the .env file and set your BASE_URL.
Example for Star Wars API:

BASE_URL=https://swapi.info/api
DEBUG=true

### 3. Run the tests
```bash
npm test                    # Run all tests
npm test -- --watch         # Run in watch mode
npm test -- --coverage      # Run with coverage report
```

### 4. Run specific test files
```bash
npm test -- src/tests/swapi-people.test.ts
npm test -- src/tests/swapi-*.test.ts
```

# Project Structure and Explanation
File / Folder,Purpose (Junior Tester Explanation)
.gitignore,"Tells Git which files/folders to ignore (like node_modules, .env, coverage reports). Prevents committing unnecessary or secret files."
.env.example,Template for environment variables. Copy it to .env and fill in your settings.
package.json,"Lists all project dependencies and scripts (npm test, npm test:watch, etc.)."
tsconfig.json,TypeScript compiler configuration. Tells TypeScript how to understand and compile our code.
jest.config.js,"Configuration for Jest. Tells Jest to use TypeScript, where to find tests, and how to run them."
README.md,This file — explains the whole framework.
src/,Main source folder containing all our test code.
src/config/environment.ts,Loads .env file and provides BASE_URL and other config values to the tests.
src/utils/apiClient.ts,"Clean wrapper around Axios. Used to make GET, POST, PUT, DELETE requests. Includes helpful logging."
src/utils/dataGenerator.ts,"Uses Faker to generate realistic fake data (users, posts, etc.). Can be used in any test."
src/utils/mockHelpers.ts,Helper to easily create and start the mock server (MSW).
src/utils/testUtils.ts,Reusable helper functions like expectApiSuccess() to keep tests clean and readable.
src/mocks/handlers.ts,Default mock responses using MSW. You can add or override these in individual tests.
src/setupTests.ts,Runs automatically before all tests. Good place for global setup.
src/tests/,Folder where all your actual test files live (.test.ts files).
src/tests/example-api.test.ts,Example test file using JSONPlaceholder (good starting template).
src/tests/swapi-*.test.ts,"Example test files for the Star Wars SWAPI (people, planets, starships, root)."

# Key Features
- TypeScript – Better code quality and auto-completion
- Jest – Powerful test runner with describe, it, beforeAll, beforeEach, afterAll, etc.
- ApiClient – One clean place to make all HTTP requests
- MSW (Mock Service Worker) – Mock API responses without hitting the real server (great for offline/CI testing)
- Faker Data Generator – Generate realistic test data easily
- Environment Config – Switch between dev, staging, or SWAPI easily via .env
- Debug Logging – Set DEBUG=true in .env to see requests and responses
- Reusable Utilities – Keep your tests short and maintainable

# How to write new tests
1. Create a new file in src/tests/ ending with .test.ts
2. Import what you need:
```Typescript
import { api } from '../utils/apiClient';
import { dataGenerator } from '../utils/dataGenerator';
import { createTestServer } from '../utils/mockHelpers';
import { expectApiSuccess } from '../utils/testUtils';
import { http, HttpResponse } from 'msw';
```
3. Use the standard structure:
```Typescript
const server = createTestServer();

describe('Your Feature Name', () => {
  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' });
  });

  beforeEach(() => {
    server.resetHandlers();
  });

  afterAll(() => {
    server.close();
  });

  it('should do something useful', async () => {
    const response = await api.get('/people');
    expectApiSuccess(response);
    expect(response.data.results.length).toBeGreaterThan(0);
  });
});
```

# Using the Star Wars SWAPI Examples
The framework comes with ready-to-run tests for SWAPI:
- swapi-root.test.ts        – Tests the root endpoint
- swapi-people.test.ts      – People/characters (Luke, Darth Vader, search, etc.)
- swapi-planets.test.ts     – Planets (Tatooine, pagination, mocking)
- swapi-starships.test.ts   – Starships (Millennium Falcon, custom mocks)

Just run:
```bash
npm test -- src/tests/swapi-*.test.ts
```

# Useful Commands
Command,Description
npm test,Run all tests
npm test -- --watch,Run tests in interactive watch mode
npm test -- --coverage,Generate coverage report
npm test -- src/tests/swapi-people.test.ts,Run only one test file
DEBUG=true npm test,Enable request/response logging


# Extending the Framework
You can easily:

- Add more mock handlers in src/mocks/handlers.ts
- Create new data generators in dataGenerator.ts
- Add authentication helpers to apiClient.ts
- Add response schema validation (Zod)
- Integrate Allure or other reporting tools


# Notes
- Never commit the .env file (it is already ignored in .gitignore)
- All tests using mocks do not require internet
- Real API tests need a working internet connection
- Feel free to modify any file — the framework is designed to be simple and extensible

# Project Structure

api-test-framework/
├── README.md     
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env.example
└── src/
    ├── config/
    │   └── environment.ts
    ├── mocks/
    │   └── handlers.ts
    ├── tests/
    │   └── example-api.test.ts
    ├── utils/
    │   ├── apiClient.ts
    │   ├── dataGenerator.ts
    │   ├── mockHelpers.ts
    │   └── testUtils.ts
    └── setupTests.ts