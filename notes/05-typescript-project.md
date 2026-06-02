# Typescript Application Project

- [Typescript Application Project](#typescript-application-project)
  - [What does this app do?](#what-does-this-app-do)
  - [Project Structure](#project-structure)
  - [Generating Random Data](#generating-random-data)
    - [Why do we need to add this at the top of index.ts?](#why-do-we-need-to-add-this-at-the-top-of-indexts)
  - [Adding Marker on the Map](#adding-marker-on-the-map)
    - [Add bad code for creating markers](#add-bad-code-for-creating-markers)
    - [Refactor into a better approach using interfaces](#refactor-into-a-better-approach-using-interfaces)
      - [Good Approach #1](#good-approach-1)
    - [Best and the only approach we should follow](#best-and-the-only-approach-we-should-follow)
  - [Adding Info Window to show on the Marker](#adding-info-window-to-show-on-the-marker)
  - [Adding Optional Implements Clauses](#adding-optional-implements-clauses)
  - [TS File Structure](#ts-file-structure)

## What does this app do?

1. It randomly generate a User (name, age, etc) and a Company (name, business, etc).
2. Every User and Business will have a longitude and latitude.
3. This will be represented on Google Maps.
4. We will see how classes and interface helps us with code re-use.
5. For this, we will need to make use of a parcel bundler.
6. To do this we will need to execute, `npx parcel index.html`
7. We will go to workspace folder and generate a new project folder `maps`.
8. Parcel Bundler
   1. We will create an index.html
   2. Then inside a `<script />` we will import `index.ts`.
   3. Then parcel will see, ohh a .ts file, so I will compile it into a JS then replace this script tage.
9. To run the parcel bundler we will run
   1. `npx parcel index.html`
   2. Parser will automatically create the `index.js` and replace it in the HTML.
10. After running the above command and visting the URL [http://localhost:1234](http://localhost:1234)
11. After inspecting hte page we can see that the `index.ts` file that we added is no longer visible, and instead a `.js` file is visible. ![Inspect Image](images/05-typescript-project/parcel.png)

```HTML
// index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <script src="https://maps.googleapis.com/maps/api/js?key=<YOUR-API-KEY>&callback=Function.prototype&libraries=places,marker"></script>
  <script type="module" src="./src/index.ts"></script>
</body>
</html>
```

## Project Structure

1. Every different file will have a different class, to represent different entities.
2. There will be three entitites.
   1. Randomly Generated
      1. User class
      2. Company class
   2. Map class to represent the map
3. `src/` folder
   1. `Map.ts`
   2. `User.ts`
   3. `Company.ts`
   4. All of the above will be imported in `index.ts`
4. By convention, whenever we use a file to represent a class, we write the file name with a capital letter.
5. Since index.ts will not have any classs, therefore, it will be named in lowercase.

## Generating Random Data

1. To generate random data we will be using the `faker` package.
2. When we are writing Typescript code we are free to add any JavaScript library.
   1. But, typescript wants to check our code. It wants to know all the functions we have, the type of arguments they take, the type of data they return etc.
   2. Therefore, if we use any JavaScript library in our project, we will need to supply type information.
   3. This is known as a `Type Definition File`
   4. They can be thought of as an adapter, which specifies the type information along side the JavaScript library.
   5. They are installed automatically when we install a package (if they have it).
   6. We have to add a type definition file manually, if it is not included.
   7. Type definition files for the popular library are publicly available (for most).
   8. They can be installed from the `Definately Typed` module.
   9. We can install the type definition file using the `Definately Typed Naming Scheme` using the format
      1. `@types/{library name}`
      2. Ex. `@types/faker`
3. If we hold the `Ctrl` / `Cmd` button and click on the `faker` import, we can see the type definition.

```typescript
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
```

Now we can make use of this in the `index.ts` file.

Before, we do that we will need to export the `User` class from the `User.ts` file.

```typescript
// src/User.ts
// Default Export
// Avoid using Default Export
// in the TS world.

// Does not apply to third party modules
export default 'red';

// Named Export
export { User };
```

```typescript
// src/index.ts
// Named import
import { User } from './User';
// Default Import
import red from './User';

console.log(red);
```

For installing the Google Maps TS SDK, run the following command

```bash
pnpm install @types/google.maps
```

Also, we will need to add this line at the top of the `index.ts` file

```typescript
/// <reference types="@types/google.maps" />
```

### Why do we need to add this at the top of index.ts?

1. When we added the `<script>` tag to add the Google SDK in `index.html` file, TS does not automatically come to know about it.
2. To help TS understand that yes we do have a `google` window variable, we need to add the reference to the type.
3. This makes sure that we can access the `maps` from the `google` namesapce in `index.ts` file.
4. We should also get in the habbit of reading the typedefinition files to understand to some extent how a library works.

To show Google Map follow the below steps:
1. Add a `mapDiv` in `index.html` 
   1. `<div id="map" style="height: 100vh;"></div>`
   2. Make sure that the div has some fixed height
2. Add the following code in `index.ts`

```typescript
const mapDiv = document.getElementById('map');
if (mapDiv) {
  new google.maps.Map(mapDiv, {
    zoom: 1,
    center: {
      lat: 0,
      lng: 0,
    },
  });
}
```

Following are the things that we can effectively do in the `index.ts` file.

1. We have a import statement of the `Company` class
   1. We can use it to create a new instance of a Company
   2. We can refrence 
      1. companyName
      2. catchPhrase
      3. lat
      4. lng
2. We also import the `User` class
   1. We can use it to create a new instance of a `User` class
   2. We can also reference the instance
      1. name
      2. lat
      3. lng
3. We also have access to the `google` window variable
   1. We can
      1. setZoom()
      2. setCenter()
      3. setStreetView()
      4. getHeading()
      5. setHeading()
      6. panTo()
   2. And calling the above methods can break our app
   3. We don't want to give this much surface area for change.

Therefore,the total surface area of what we can do in the `index.ts` file is huge.

Do we want it? No. 

Why? If another engineer, comes into our project, and starts calling methods it may break our app. We haven't vetted all of these methods. Therefore, we shouldn't arbitarily allow to call these methods. That would decrease the chances of breaking our application horribly.

How do we hide these functionality? Through classes with private access modifiers.

Maybe we should only allow the following things to be done within the `index.ts` file. (Ideal things)

1. `Company` class
   1. Create new objects
   2. Reference `name`, `slogan`, `lat` and `lng`
2. `User` class
   1. Create new objects
   2. Reference `name`, `age`, `lat`, `lng`
3. Custom `Map` class <-- We will create
   1. Create new objects
   2. `addMarker()`
   3. Google Map and all of its associated dangerous functions will not be easily exposed in our `index.ts` file.
   4. We will hide it behind this black box
   5. The whole idea, if we limit things, then the chances of breaking the app becomes minimal.

To do this, we will create a class `CustomMap` and use the `google.map` inside it.

```typescript
// file: src/CustomMap.ts

/// <reference types="@types/google.maps" />

class CustomMap {
  // We want to prevent access to this
  // property
  private googleMap: google.maps.Map;

  constructor(mapDiv: HTMLElement) {
    this.googleMap = new google.maps.Map(mapDiv, {
      zoom: 1,
      center: {
        lat: 0,
        lng: 0,
      },
    });
  }
}

export { CustomMap };
```

```typescript
// file: src/index.ts

const mapDiv = document.getElementById('map');
if (mapDiv) {
  const customMap = new CustomMap(mapDiv);
}
```

## Adding Marker on the Map

### Add bad code for creating markers

```typescript
// file: src/index.ts

// Named import
import { User } from './User';
import { Company } from './Company';
import { CustomMap } from './CustomMap';

const user = new User();
console.log(user);

const company = new Company();
console.log(company);

const mapDiv = document.getElementById('map');
if (mapDiv) {
  const customMap = new CustomMap(mapDiv);
  customMap.addUserMarker(user);
  customMap.addCompanyMarker(company);
}
```

```typescript
// file: src/CustomMap.ts

/// <reference types="@types/google.maps" />

// This is a value as well as a type
// A class has this nature
import { Company } from './Company';
import { User } from './User';

class CustomMap {
  // We want to prevent access to this
  // property
  private googleMap: google.maps.Map;

  constructor(mapDiv: HTMLElement) {
    this.googleMap = new google.maps.Map(mapDiv, {
      zoom: 1,
      mapId: '1',
      center: {
        lat: 0,
        lng: 0,
      },
    });
  }

  // BAD CODE
  // We shouldn't create two different methods
  // for adding a marker.

  // Instead we should create just one method
  addUserMarker(user: User): void {
    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: this.googleMap,
      position: {
        lat: user.location.lat,
        lng: user.location.lng,
      },
    });
  }

  addCompanyMarker(company: Company): void {
    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: this.googleMap,
      position: {
        lat: company.location.lat,
        lng: company.location.lng,
      },
    });
  }
}

export { CustomMap };

```

### Refactor into a better approach using interfaces

#### Good Approach #1

```typescript
addUserMarker(mappable: User | Company): void {
  const marker = new google.maps.marker.AdvancedMarkerElement({
    map: this.googleMap,
    position: {
      lat: mappable.location.lat,
      lng: mappable.location.lng,
    },
  });
}
```

**Company**

| property    | value                           |
| ----------- | ------------------------------- |
| companyName | string                          |
| catchPhrase | string                          |
| location    | { lat: number, lng: number }    |

**User**

| property    | value                           |
| ----------- | ------------------------------- |
| name        | string                          |
| location    | { lat: number, lng: number }    |

In TS, when we write expressions like `Company | User`, it does a parrying operation, where it only keeps the common part, and deletes
everything else.

Thus,

**Company | User** or **User | Company** becomes

| property    | value                           |
| ----------- | ------------------------------- |
| location    | { lat: number, lng: number }    |

See the image below. ![common](images/05-typescript-project/union-operator.png)

But this is a bad approach. Why?

Because if in the future we want to re-use this method for other types such as

```typescript
// file: CarLot.ts
class CarLot {
  lat: number;
  lng: number;
}

// file: Park.ts
class Park {
  lat: number;
  lng:
}
```

Then we would have to

1. Import the newly added classes in the `CustomMap.ts` and
2. Keep on updating the type of the `mappable` argument.

```typescript
// file: CustomMap.ts

import { User } from './User.ts';
import { Company } from './Company.ts';
import { CarLot } from './CarLot.ts';
import { Park } from './Park.ts';

class CustomMap {
  ...

  addMarker(mappable: User | Company | CarLot | Park | ...) { ... }
}
```

This is not scalable, since there is a tight coupling between all of our classes.

And if we have 30 different classes, then our method signature is going to be huge.

### Best and the only approach we should follow

We will be inverting the dependency. We will say, if you (a class) needs to be able to use `addCustomMarker()` then it is upto you to satisfy the requirements of the method and not the other way around.

We will say,

1. If you want to show up on the map, the class, needs to have
   1. A `lat`itude
   2. A `lng`itude

Here we will define an `interface Mappable`, where `Mappable` is a gatekeeper to the `addMarker` function / method.

And the classes (`User` and `Company`) that wants to use the `addMarker` method must satisfy the interface `Mappable` to work with the CustomMap's addMarker method.

It is upto the other classes to opt-in, to be mappable and not the other way around. The user has to choose to satisfy the interface, bu having the 

1. Correct properties
2. Correct methods

present inside the interfaces.

Using interfaces a single type can resolve to multiple types.

1. `User` is also a `Mappable` and `Company` is also a `Mappable`.

```typescript
// file: src/CustomMap.ts

/// <reference types="@types/google.maps" />

// This is a value as well as a type
// A class has this nature
// import { Company } from './Company';
// import { User } from './User';

// Instructions to every other class
// on how they can be an argument to `addMarker`
interface Mappable {
  location: {
    lat: number;
    lng: number;
  };
}

class CustomMap {
  // We want to prevent access to this
  // property
  private googleMap: google.maps.Map;

  constructor(mapDiv: HTMLElement) {
    this.googleMap = new google.maps.Map(mapDiv, {
      zoom: 1,
      mapId: '1',
      center: {
        lat: 0,
        lng: 0,
      },
    });
  }

  // BAD CODE
  // We should create two different methods
  // for adding a marker.
  // addUserMarker(user: User): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: user.location.lat,
  //       lng: user.location.lng,
  //     },
  //   });
  // }

  // addCompanyMarker(company: Company): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: company.location.lat,
  //       lng: company.location.lng,
  //     },
  //   });
  // }

  // GOOD CODE
  // addUserMarker(mappable: User | Company): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: mappable.location.lat,
  //       lng: mappable.location.lng,
  //     },
  //   });
  // }

  // BEST CODE
  // No longer a user or company, it is a generic
  // addMarker() method now
  addMarker(mappable: Mappable): void {
    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: this.googleMap,
      position: {
        lat: mappable.location.lat,
        lng: mappable.location.lng,
      },
    });
  }
}

export { CustomMap };
```

```typescript
// file: src/index.ts

// /// <reference types="@types/google.maps" />

// Named import
import { User } from './User';
import { Company } from './Company';
import { CustomMap } from './CustomMap';
// Default Import
// import red from './User';
// console.log(red);

const user = new User();
console.log(user);

const company = new Company();
console.log(company);

const mapDiv = document.getElementById('map');
if (mapDiv) {
  const customMap = new CustomMap(mapDiv);
  // customMap.addUserMarker(user);
  // customMap.addCompanyMarker(company);

  // user and company satisfy the properties
  // of the interface Mappable

  // This is an implicit check
  customMap.addMarker(user);
  customMap.addMarker(company);

  // new google.maps.Map(mapDiv, {
  //   zoom: 1,
  //   center: {
  //     lat: 0,
  //     lng: 0,
  //   },
  // });
}
```

## Adding Info Window to show on the Marker

Refer to the [documentation](https://developers.google.com/maps/documentation/javascript/infowindows) on Info Windows.


Following is the important bit of the code,

```typescript
// This example displays a marker at the center of Australia.
// When the user clicks the marker, an info window opens.

async function init(): Promise<void> {
    // Import the needed libraries.
    const [{ InfoWindow }, { AdvancedMarkerElement }] = await Promise.all([
        google.maps.importLibrary('maps'),
        google.maps.importLibrary('marker'),
    ]);

    // Get the map element and the inner map from it.
    const mapElement = document.querySelector('gmp-map')!;
    const innerMap = mapElement.innerMap;

    // Get the center of the map.
    const center = mapElement.center;

    // Create the info window content.
    const heading = document.createElement('h1');
    heading.textContent = 'Uluru (Ayers Rock)';

    const content = document.createElement('div');

    const infoParagraph = document.createElement('p');
    infoParagraph.textContent = `Uluru, also referred to as Ayers Rock, is a large sandstone rock formation 
  in the southern part of the Northern Territory, central Australia. It lies
  335 km (208 mi) south west of the nearest large town, Alice Springs; 450 km 
  (280 mi) by road. Kata Tjuta and Uluru are the two major features of the 
  Uluru - Kata Tjuta National Park. Uluru is sacred to the Pitjantjatjara and 
  Yankunytjatjara, the Aboriginal people of the area. It has many springs, 
  waterholes, rock caves and ancient paintings. Uluru is listed as a World 
  Heritage Site.`;

    content.appendChild(infoParagraph);

    const link = document.createElement('a');
    link.href = 'https://en.wikipedia.org/w/index.php?title=Uluru';
    link.textContent = 'https://en.wikipedia.org/w/index.php?title=Uluru';
    link.target = '_blank';
    content.appendChild(link);

    // Create the info window.
    const infoWindow = new InfoWindow({
        headerContent: heading,
        content,
        ariaLabel: 'Uluru',
        maxWidth: 500, // Set max width (optional).
    });

    // Create the marker.
    const marker = new AdvancedMarkerElement({
        position: center,
        map: innerMap,
        title: 'Uluru (Ayers Rock)',
        gmpClickable: true,
    });

    // Open the info window when the map loads.
    infoWindow.open({
        anchor: marker,
        map: innerMap,
    });

    // Open the info window when the marker is clicked.
    marker.addEventListener('gmp-click', () => {
        infoWindow.open({
            anchor: marker,
            map: innerMap,
        });
    });
}

void init();
```

We will have to create something like this to support displaying the info window on the markers. The steps are largely as follows,

1. We create a `infoWindow` passing the content that we want to show as a HTML string
2. We create a `marker` using `google.maps.marker.AdvancedMarkerElement`.
3. We add a `click` event listener to the `marker` element and call the `infoWindow.open(map, marker)` to show the infoWindow on top of the marker.

Before we start, we need to somehow get the content to be displayed in the Info Window for the objects that are passed to the addMarker() method.

We will be adding a method to the `Mappable` interface contract.

```typescript
// Instructions to every other class
// on how they can be an argument to `addMarker`
interface Mappable {
  location: {
    lat: number;
    lng: number;
  };

  markerContent(): string;
}
```

Now we have to update the `User` and `CustomMap` class.

```typescript
import { faker } from '@faker-js/faker';

class Company {
  companyName: string;
  catchPhrase: string;
  location: {
    lat: number;
    lng: number;
  };

  constructor() {
    this.companyName = faker.company.name();
    this.catchPhrase = faker.company.catchPhrase();
    this.location = {
      lat: faker.location.latitude(),
      lng: faker.location.longitude(),
    };
  }

  // This name has to match that in the interface
  // Please Typescript can only ensure that the return type
  // is string, if we return anything else other than HTML string
  // TS cannot help us there
  markerContent(): string {
    return `
      <div>
        <h1>Company Name: ${this.companyName}</h1>
        <h3>Catchphrase: ${this.catchPhrase}</h3>
      </div>
    `;
  }
}

export { Company };
```

```typescript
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
```

```typescript
/// <reference types="@types/google.maps" />

// This is a value as well as a type
// A class has this nature
// import { Company } from './Company';
// import { User } from './User';

// Instructions to every other class
// on how they can be an argument to `addMarker`
interface Mappable {
  location: {
    lat: number;
    lng: number;
  };

  markerContent(): string;
}

class CustomMap {
  // We want to prevent access to this
  // property
  private googleMap: google.maps.Map;

  constructor(mapDiv: HTMLElement) {
    this.googleMap = new google.maps.Map(mapDiv, {
      zoom: 1,
      mapId: '1',
      center: {
        lat: 0,
        lng: 0,
      },
    });
  }

  // BEST CODE
  // No longer a user or company, it is a generic
  // addMarker() method now
  addMarker(mappable: Mappable): void {
    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: this.googleMap,
      position: {
        lat: mappable.location.lat,
        lng: mappable.location.lng,
      },
    });

    marker.addEventListener('click', (ev) => {
      const infoWindow = new google.maps.InfoWindow({
        content: mappable.markerContent(),
      });

      infoWindow.open(this.googleMap, marker);
    });
  }
}

export { CustomMap };
```

Now, since the `User` and `Compnay` satisfy the interface `Mappable` therefore, we can

1. Pass them to the `addMarker()` method
2. And also render them easily inside the info window

## Adding Optional Implements Clauses

If we update the `Mappable` interface, with another property
say color, we will see errors popping up in `index.ts` file at the line where we are passing the `user` and `company` objects to the `addMarkerMethod()`, but if we open the `User` and `Company` class
we do not see any errors there, even though the files we need to fix are `User` and `Company` classes.

To ensure, that we see the correct error message, in the class definitions, we must use the `implements` interface.

Updated definition of the interface. We will need to export this interface as well.

```typescript
interface Mappable {
  location: {
    lat: number;
    lng: number;
  };
  color: string;

  markerContent(): string;
}

...

export  { ..., Mappable };
```

We will now need to import this interface in the `User` and `Company` class, and use the `implements` keyword.

```typescript
import { faker } from '@faker-js/faker';
import { Mappable } from './CustomMap';

class User implements Mappable { .. }
```

We get an error message now, that color property is missing.

To fix, we add this.

```typescript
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

  ...
}
```

This is not required at all. This is required, such that if we somehow fail, then Typescript shows us where exactly to make the fixes.

```typescript
import { faker } from '@faker-js/faker';
import { Mappable } from './CustomMap';

class Company implements Mappable {
  companyName: string;
  catchPhrase: string;
  location: {
    lat: number;
    lng: number;
  };
  color: string = 'green';

  ...
}
```

We created all of this, so that from the `index.ts` file we could retrict the capabilities and surface for change.

And the only thing that other engineers can do is

1. Create objects
2. Add markers

Other engineers cannot mess with this. Another engineer can open up the file to see the implementation, but they cannot do anything harmful, without editing the file.

## TS File Structure

1. At the very top we will have a number of
   1. Interface definitions for working with this class
   2. Ex.
      1. Other classes can choose to implement this interface to wortk with this class.
      2. Which will lead to code reuse and low coupling between the classes inside of our application.
2. Class definitions
