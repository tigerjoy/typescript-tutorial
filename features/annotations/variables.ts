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

// When to use annotation
// 1. Function that returns a any type

const json = `{
  "x": 10,
  "y": 20
}`;

// coordinates has a type annotation of any
const coordinates: { x: number; y: number } = JSON.parse(json);

console.log(coordinates); // { x: 10, y: 20 }

// coordinates.asdsadasdasdsa;

// 2. When we declare a variable on one line
// and initialize it later
let words = ['red', 'green', 'blue'];
// let foundWord: boolean;
// Better code
let foundWord = false;

for (let i = 0; i < words.length; i++) {
  if (words[i] === 'green') {
    foundWord = true;
  }
}

// 3. Variable whose type cannot be inferred correctly.
let numbers = [-10, -1, 12];
// numberAboveZero stores false if there are no numbers
// above zero, otherwise it stores the first number
// that is not zero.

// Below Type Annotaion means
// numberAboveZero can either be boolean or number
let numberAboveZero: boolean | number = false;

// This is a bad code example, but we should avoid this
// practice.

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    // Here we will get an error
    // Since the inferred type of numberAboveZero
    // is boolean, since it was first assigned 'false'
    // but we also want it to hold a number as well.

    // In such cases, to make the error go away,
    // we have to explicitly specity the type annotation
    // of numberAboveZero
    numberAboveZero = numbers[i];
  }
}