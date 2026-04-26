import { faker } from '@faker-js/faker';

/**
 * Test Data Generator using Faker
 * Junior explanation: Instead of writing fake data by hand every time,
 * we have reusable functions that create realistic-looking data automatically.
 * You can import these in ANY test file!
 */
export const dataGenerator = {
  /**
   * Creates a fake user object
   * @returns a user with random but realistic name, email, etc.
   */
  generateUser: () => {
    return {
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      username: faker.internet.username(),
      phone: faker.phone.number(),
      website: faker.internet.url(),
      // You can add more fields your API uses
    };
  },

  /**
   * Creates a fake post (for JSONPlaceholder or similar APIs)
   */
  generatePost: () => {
    return {
      id: faker.number.int({ min: 1000, max: 9999 }),
      title: faker.lorem.sentence(),
      body: faker.lorem.paragraph(),
      userId: faker.number.int({ min: 1, max: 10 }),
    };
  },

  /**
   * Creates many items at once
   * Example: dataGenerator.generateUsers(5) → array of 5 users
   */
  generateUsers: (count: number) => {
    return Array.from({ length: count }, () => dataGenerator.generateUser());
  },
};

// Optional: Seed Faker so tests are repeatable (same data every time you run)
faker.seed(123); // change number if you want different data