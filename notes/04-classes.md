# Classes in TypeScript

- [Classes in TypeScript](#classes-in-typescript)
  - [What are are classes?](#what-are-are-classes)
  - [How TS classes are different from ES2015 class syntax?](#how-ts-classes-are-different-from-es2015-class-syntax)
  - [Fields in Classes](#fields-in-classes)
  - [Fields with Inheritance](#fields-with-inheritance)
  - [Why do we need classes?](#why-do-we-need-classes)

## What are are classes?

1. Classes are a blueprint to create an object with some fields (values) and methods (functions) to represent a `thing`
2. Steps to create a clas
   1. First: Define a set of fields (values) and **methods (functions)** to represent a `thing`
   2. Second: Define a set of **fields (values)** abd methods (functions) to represent a 'thing'

```typescript
class Vehicle {
  drive(): void {
    console.log('chugga chugga');
  }

  honk(): void {
    console.log('beep');
  }
}

// Creating instance of a class
const vehicle = new Vehicle();

vehicle.drive();
vehicle.honk();
```

## How TS classes are different from ES2015 class syntax?

```typescript
class Vehicle {
  drive(): void {
    console.log('chugga chugga');
  }

  honk(): void {
    console.log('beep');
  }
}

// Car is a type of Vehicle
// This is how we share code
class Car extends Vehicle {
  // Overridden method in the child class
  drive(): void {
    console.log('vroom vroom');
  }
}

// Creating instance of a class
const vehicle = new Vehicle();

vehicle.drive();
vehicle.honk();

// Creating instace of car
const car = new Car();
car.drive(); // Prints vroom vroom instead of chugga chugga
```

TS classes have modifiers that are absent on ES2015 classes. These are used to restrict access.

By default, every property and methods on a class has the public modifier. They are accessible from every where.

1. `public`
   1. This method can be called any where, any time.
2. `private`
   1. This method can only be called by other methods in this class.
3. `protected`
   1. This method can be called by other methods in this class, or by other methods in child classes.

```typescript
class Vehicle {
  public drive(): void {
    console.log('chugga chugga');
  }

  // private honk(): void {
  protected honk(): void {
    console.log('beep');
  }
}

// ES2015 vs TS Classes

// TS Classes have access modifiers like
// public, private, protected

// There is still another error here.
// We cannot decrease the access of the method
// of the super class.

// private can be made protected or public.
// But not the other way round.

// Child class cannot have a different modifier
// than the parent class

// If drive() was not present in the parent class
// then the below declaration would not cause any issues.
class Car extends Vehicle {
  // private drive(): void {
  drive(): void {
    console.log('vroom vroom');
  }

  startDrivingProcess(): void {
    this.drive();
    // Since this method is marked private
    // therefore, we cannot call honk()
    // from the child class.

    // To access this we will need to
    // mark honk() as protected.
    this.honk();
  }
}

const myCar1 = new Car();
// When drive()'s access specifier is made private
// then TS gives error that private property cannot be
// accessed from outside the class.

// But the program doesn't compile using tsc
// gives error, but with tsx it runs fine since it
// transpiles to JavaScript, but doesn't do type checking
// unlike the tsc command.
// myCar1.drive();

// Instead if we call the public method it works.
myCar1.startDrivingProcess();

// Why do we need access specifiers?

// It is not made private over any type of security concern
// around like being hacked or anything.

// When we define a method as being private, we are
// not adding any layer of security.

// The only reason to mark something as private is to restrict
// the different methods that other developers can call.
// We might have a method, that does something complicated
// or there is complicated way of using it. We do not trust other
// developers to use it safely.

// If other developers call this method, then something might likely break.

```

## Fields in Classes

```typescript
class Vehicle {
  // We want to initialize the field when we
  // declare it
  // color: string;

  // To initiliaze it we write
  // color: string = 'red';

  // If we define a constructor
  // then we do not need the above line
  // color: string;

  // To initialize the class fields
  // during object creation we use the
  // constructor
  // constructor(color: string) {
  //   this.color = color;
  // }

  // A shorter version would be
  // Defines the color property and also assigns to it.
  // Class fields can have access modifiers too
  // constructor(public color: string) {}
  constructor(protected color: string) {}

  public drive(): void {
    console.log('chugga chugga');
  }

  // private honk(): void {
  protected honk(): void {
    console.log('beep');
  }
}


// // Creating instance of a class
const vehicle = new Vehicle('orange');
// Now we will no longer be able to access color
// since it has access modifier of protected
// console.log(vehicle.color);
```

## Fields with Inheritance


```typescript
class Vehicle {
  // We want to initialize the field when we
  // declare it
  // color: string;

  // To initiliaze it we write
  // color: string = 'red';

  // If we define a constructor
  // then we do not need the above line
  // color: string;

  // To initialize the class fields
  // during object creation we use the
  // constructor
  // constructor(color: string) {
  //   this.color = color;
  // }

  // A shorter version would be
  // Defines the color property and also assigns to it.
  // Class fields can have access modifiers too
  // constructor(public color: string) {}
  constructor(protected color: string) {}

  public drive(): void {
    console.log('chugga chugga');
  }

  // private honk(): void {
  protected honk(): void {
    console.log('beep');
  }
}

// // Creating instance of a class
const vehicle = new Vehicle('orange');
// Now we will no longer be able to access color
// since it has access modifier of protected
// console.log(vehicle.color);

// Since the constructor of the Car is missing, calling the constructor
// means calling the parent class's constructor
class Car extends Vehicle {
  // super is a reference to the parent class instance
  // Vehicle

  // We did not put a public keyword in front of
  // color since we don't want to recreate the same field
  constructor(
    public wheels: number,
    color: string,
  ) {
    super(color);
  }

  // private drive(): void {
  drive(): void {
    console.log('vroom vroom');
  }

  startDrivingProcess(): void {
    this.drive();
    // Since this method is marked private
    // therefore, we cannot call honk()
    // from the child class.

    // To access this we will need to
    // mark honk() as protected.
    this.honk();
  }
}

// We have to provide it color / string
// that will serve as the color
const myCar1 = new Car(4, 'red');
```

## Why do we need classes?

1. All logic is contained within it