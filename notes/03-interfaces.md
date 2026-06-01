# Interfaces in Typescript

- [Interfaces in Typescript](#interfaces-in-typescript)
  - [Why Interfaces?](#why-interfaces)
  - [Long Type Annotations and its Fix](#long-type-annotations-and-its-fix)
  - [Functions in Interfaces](#functions-in-interfaces)
    - [General Strategy for Reusable Code in TS](#general-strategy-for-reusable-code-in-ts)

## Why Interfaces?

1. Interfaces + Classes = How we get really strong code reuse in TS
2. Definition
   1. Interface creates a new type, describing the property names and value types of an object

## Long Type Annotations and its Fix

```typescript
const oldCivic = {
  name: 'Civic',
  year: 2000,
  broken: true,
};

// This type annotiation is really long.
// If we added more functions, then we would have to
// duplicate this, and this file would become unreadable.
// This is where interfaces come in handy to define the type
// once and use if every where.
const printVehicle = (vehicle: {
  name: string;
  year: number;
  broken: boolean;
}): void => {
  console.log(`Name: ${vehicle.name}`);
  console.log(`Year: ${vehicle.year}`);
  console.log(`Broken?: ${vehicle.broken}`);
};

printVehicle(oldCivic);
```

We can use interfaces here

```typescript
interface Vehicle {
  name: string;
  year: number;
  broken: boolean;
}

const oldCivic = {
  name: 'Civic',
  year: 2000,
  broken: true,
};

// To call this function we must provide an object
// that satisfies the requirement of the Vehicle interface
// Therefore, we are allowed to pass in the oldCivic variable
const printVehicle = (vehicle: Vehicle): void => {
  console.log(`Name: ${vehicle.name}`);
  console.log(`Year: ${vehicle.year}`);
  console.log(`Broken?: ${vehicle.broken}`);
};

printVehicle(oldCivic);
```

Interfaces with Functions

```typescript
interface VehicleEnhanced {
  name: string;
  year: Date;
  broken: boolean;
  // This needs to have a method summary()
  // that returns a string
  summary(): string;
}

const oldCivicEnhanced = {
  name: 'civic',
  year: new Date(),
  broken: true,
  summary(): string {
    return `
      Name: ${this.name}
      Year: ${this.year}
      Broken?: ${this.broken}
    `;
  },
};

const printVehicleEnhanced = (vehicle: VehicleEnhanced): void => {
  console.log(vehicle.summary());
};

printVehicleEnhanced(oldCivicEnhanced);
```

## Functions in Interfaces

```typescript
// There is an issue with the above approach.

// If we remove the other properties from the interface
// we will still not receive any errors, since technically
// oldCivicEnhanced still satisfies the interface definition
// VehicleEnhanced.

// And since we are only referring to the summary()
// method inside the printVehicleEnhanced(), no errors are
// thrown.

// It does not check if it has any extra properties or not
// and does not disquality it.

// Now that our interface has only one function inside it,
// is it still appropriate to call this interface a Vehicle.

// The better interface name would be Reportable.
interface VehicleEnhanced {
  // name: string;
  // year: Date;
  // broken: boolean;
  // This needs to have a method summary()
  // that returns a string
  summary(): string;
}

const oldCivicEnhanced = {
  name: 'civic',
  year: new Date(),
  broken: true,
  summary(): string {
    return `
      Name: ${this.name}
      Year: ${this.year}
      Broken?: ${this.broken}
    `;
  },
};

const printVehicleEnhanced = (vehicle: VehicleEnhanced): void => {
  console.log(vehicle.summary());
};

printVehicleEnhanced(oldCivicEnhanced);
```

Therefore, we can refactor this code to make it more generic.

```typescript
interface Reportable {
  summary(): string;
}

const oldCivicEnhanced = {
  name: 'civic',
  year: new Date(),
  broken: true,
  summary(): string {
    return `
      Name: ${this.name}
      Year: ${this.year}
      Broken?: ${this.broken}
    `;
  },
};

// This no longer requries a vehicle, only objects that
// reportable therefore, we should update the function
// definition.
const printSummary = (item: Reportable): void => {
  console.log(item.summary());
};

printSummary(oldCivicEnhanced);
```

Interfaces help us create generic reusable functions.

```typescript
// We can use a single interface to define the
// shape of very different objects.

// By doing so, we can make use of generic functions.
// Below is a generic interface
interface Reportable {
  summary(): string;
}

const oldCivicEnhanced = {
  name: 'civic',
  year: new Date(),
  broken: true,
  summary(): string {
    return `
      Name: ${this.name}
      Year: ${this.year}
      Broken?: ${this.broken}
    `;
  },
};

const myDrink = {
  color: 'brown',
  carbonated: true,
  sugar: 40,
  summary(): string {
    return `My drink has ${this.sugar} grams of sugar`;
  },
};

// This no longer requries a vehicle, only objects that
// reportable therefore, we should update the function
// definition.

// This is a re-usable function using interfaces.
// This encourages us to write reusable code with
// Typescript.
const printSummary = (item: Reportable): void => {
  console.log(item.summary());
};

// printSummary(oldCivicEnhanced);
// Since myDrink also has a summary() therefore
// it is a Reportable type and therefore printSummary()
//  generic method works with this object as well.
printSummary(myDrink);
```

1. Interface Reportable is a gatekeeper to `printSummary()` function.
2. Both the `oldCivic` and `myDrink` must satisfy the `Reportable` interface to work with `printSummary()`

### General Strategy for Reusable Code in TS

1. Create functions that accept arguments that are typed with interfaces.
2. Objects/classes can decide to `implement` a given interface to work with a function.
3. General Definition
   1. interface XYZ (XYZ is a gatekeeper to `some function`)
   2. `Object #1` and `Object #2` must satisfy the `XYZ` interface to work with `some function`
