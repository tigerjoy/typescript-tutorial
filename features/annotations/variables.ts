// Denotes we will only store values of 
// type number in apples.

// Does not work, gives error
// boolean cannot be applied to number
// const apples: number = true; X

// Works just fine
const apples: number = 5;

// TypeScript is able to automatically infer
// that apples1 is number without us indicating
// the type
let apples1 = 5;

let otherApples: number = 5;
otherApples = 10;

// Type 'string' is not assignable to 'number'
// otherApples = 'sadasd'; X

// Type annotations can be used with all
// the different types of values
let speed: string = 'fast';
// speed = 10; X

let hasName: boolean = true;

// Value which has a name identical to type
let nothingMuch: null = null;
let nothing: undefined = undefined;

// Built in objects
let now: Date = new Date();

// Array
// type: string[]
// value: ['red', ...]
let colors: string[] = ['red', 'green', 'blue'];
let myNumbers: number[] = [1, 2, 3, 4, 5];
let truths: boolean[] = [true, true, false];

// Classes
class Car { }

// car is an instance of a Car
let car: Car = new Car();

// Object Literal
let point: { x: number; y: number } = {
  x: 10,
  y: 20
};

// Function
// Syntax: (<parameters>) => <return-type>
const logNumber: (i: number) => void = (i: number) => {
  console.log(i);
}
