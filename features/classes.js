"use strict";
class Vehicle {
    drive() {
        console.log('chugga chugga');
    }
    honk() {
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
// const vehicle = new Vehicle();
// vehicle.drive();
// vehicle.honk();
// // Creating instace of car
// const myCar1 = new Car();
// myCar1.drive(); // Prints vroom vroom instead of chugga chugga
// ES2015 vs TS Classes
// TS Classes have access modifiers like
// public, private, protected
class Car extends Vehicle {
    drive() {
        console.log('vroom vroom');
    }
    startDrivingProcess() {
        this.drive();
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
