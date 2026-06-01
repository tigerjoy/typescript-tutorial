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

// Car is a type of Vehicle
// This is how we share code
// class Car extends Vehicle {
//   // Overridden method in the child class
//   drive(): void {
//     console.log('vroom vroom');
//   }
// }

// // Creating instance of a class
const vehicle = new Vehicle('orange');
// Now we will no longer be able to access color
// since it has access modifier of protected
// console.log(vehicle.color);

// vehicle.drive();
// vehicle.honk();

// // Creating instace of car
// const myCar1 = new Car();
// myCar1.drive(); // Prints vroom vroom instead of chugga chugga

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
// When drive()'s access specifier is made private
// then TS gives error that private property cannot be
// accessed from outside the class.

// But the program doesn't compile using tsc
// gives error, but with tsx it runs fine since it
// transpiles to JavaScript, but doesn't do type checking
// unlike the tsc command.
// myCar1.drive();

// Instead if we call the public method it works.
// myCar1.startDrivingProcess();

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
