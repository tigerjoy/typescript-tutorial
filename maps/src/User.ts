import { faker } from '@faker-js/faker';
import { Mappable } from './CustomMap';

class User implements Mappable {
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

  color: string = 'red';

  constructor() {
    this.name = faker.person.firstName();
    this.location = {
      lat: faker.location.latitude(),
      lng: faker.location.longitude(),
    };
  }

  markerContent(): string {
    return `<h1>User Name: ${this.name}</h1>`;
  }
}

// Default Export
// Avoid using Default Export
// in the TS world.

// Does not apply to third party modules
// export default 'red';

// Named Export
export { User };
