import { faker } from '@faker-js/faker';

class User {
  // We usually initialize it on the same line
  // if it has some hardcoded value

  // Since we want to generate random users
  // therefore we will be using a constructor
  name: string;

  // When we define location, it does not
  // assign an object directly. It only states
  // Hey, TS, we will have an location object with
  // the following shape
  location: {
    lat: number;
    lng: number;
  };

  constructor() {
    this.name = faker.person.firstName();
    this.location = {
      lat: faker.location.latitude(),
      lng: faker.location.longitude(),
    };
  }
}

// Default Export
// Avoid using Default Export
// in the TS world.

// Does not apply to third party modules
// export default 'red';

// Named Export
export { User };
