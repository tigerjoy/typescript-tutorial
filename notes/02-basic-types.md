# Types in TypeScript

- [Types in TypeScript](#types-in-typescript)
  - [Overview](#overview)
  - [Definition of Type](#definition-of-type)
  - [More on Types](#more-on-types)
  - [Categories of Types](#categories-of-types)
  - [Why do we care about types at all?](#why-do-we-care-about-types-at-all)
  - [Type Annotations and Type Interface](#type-annotations-and-type-interface)
  - [Type Annotations](#type-annotations)
    - [When to use?](#when-to-use)
      - [When we declare a variable on one line and initialize it on the other.](#when-we-declare-a-variable-on-one-line-and-initialize-it-on-the-other)
      - [When a function returns the `'any'` type and we need to clarify the value](#when-a-function-returns-the-any-type-and-we-need-to-clarify-the-value)
        - [How does JSON.parse() work?](#how-does-jsonparse-work)
        - [Type `'any'`](#type-any)
        - [The Fix](#the-fix)
      - [When we want a variable to have type that can't be inferred](#when-we-want-a-variable-to-have-type-that-cant-be-inferred)
  - [Type Inference](#type-inference)
    - [Details](#details)
    - [When to use?](#when-to-use-1)
  - [Type Annotations for Functions](#type-annotations-for-functions)
    - [Annotations for Anoymous Functions](#annotations-for-anoymous-functions)
    - [`void` and `never` types](#void-and-never-types)
    - [Destructuring with Annotations](#destructuring-with-annotations)
  - [Annotations around objects](#annotations-around-objects)
  - [Type Inference for Functions](#type-inference-for-functions)
  - [Arrays (with Types!)](#arrays-with-types)
    - [Why do we need typed arrays?](#why-do-we-need-typed-arrays)
    - [When to use typed arrays?](#when-to-use-typed-arrays)
  - [Tuples](#tuples)
    - [Why Tuples?](#why-tuples)

## Overview

1. We will be following this path
2. Path:
   1. Plain Definition + Overview
   2. Why do we care?
   3. Examples
   4. When to use this?

## Definition of Type

1. A type is an easy way to refer to the different properties + functions that a value has.
2. Example:
   1. `"red"`
      1. It is a string
      2. It is a value that has all the properties + methods that we assume that a string has
3. Properties + Methods a 'string' has in JavaScript
   1. `charAt()`
   2. `concat()`
   3. `includes()`
   4. `indexOf()`
   5. `lastIndexOf()`
   6. etc.
4. They are labels to discuss the different properties + methods that a value / variable has.

## More on Types

1. Basic Types:
   1. `string` - Ex. 'hi there', "", 'Today is Monday'
   2. `number` - Ex. .00025, -20, 4000000 (float + integer)
   3. `boolean` - Ex. true, false
2. Composite Types:
   1. `Date` - Ex. new Date()
   2. `Todo` - Ex. { id: 1, title: 'title', completed: false }

## Categories of Types

1. Primitive Types
   1. number
   2. boolean
   3. void
   4. undefined
   5. string
   6. synbol
   7. null
2. Object Types 
   1. functions
   2. arrays
   3. classes
   4. objects

We can sometime trick TypeScript to belive that one type is another type. (NOT CLEAR!)

## Why do we care about types at all?

1. Types are used by the TypeScript Compiler to analyze our code for errors
2. Types allow other engineers to understand what values are flowing around our codebase.
3. Refer to the file [Types](../features/types.ts)

## Type Annotations and Type Interface

1. This applies slightly differently to
   1. Variables
   2. Functions
   3. Objects
2. For each of these we will go through,
   1. Plain Definition + Overview
   2. Examples
   3. Why do we care?
   4. When to use this?

## Type Annotations

1. Code we add to tell Typescript what type of values a variable will refer to
2. We developers tell Typescript the type
3. For examples, head to [variables.ts](../features/annotations/variables.ts)

### When to use?

#### When we declare a variable on one line and initialize it on the other.

```typescript
let words = ['red', 'green', 'blue'];
let foundWord: boolean;

for (let i = 0; i < words.length; i++) {
  if (words[i] === 'green') {
    foundWord = true;
  }
}
```

Another example.

```typescript
let words = ['red', 'green', 'blue'];
// let foundWord: boolean;
// Better code
let foundWord = false;

for (let i = 0; i < words.length; i++) {
  if (words[i] === 'green') {
    foundWord = true;
  }
}
```

#### When a function returns the `'any'` type and we need to clarify the value

```typescript
const json = `{
  "x": 10,
  "y": 20
}`;

// coordinates has a type annotation of any
const coordinates = JSON.parse(json);

console.log(coordinates); // { x: 10, y: 20 }
```

##### How does JSON.parse() work?

1. `false' --> JSON.parse() --> boolean`
2. `'4' --> JSON.parse() --> number`
3. `'{"value": 5}' --> JSON.parse() --> {value: number}`
4. `'{"name": "alex"}' --> JSON.parse() --> {name: string}`

Anytime we use JSON.parse(), we should ideally get the above values, but Typescript cannot predict these types in advance.

Thus, when Typescript is unable to predict these types, it defaults to 'any' type. This means Typescript has no idea, what type the variables is.

##### Type `'any'` 

1. It is a type, just as 'string' or 'boolean' are.
2. Means TS has no idea what this is - can't check for correct property references
3. Avoid varaibles with 'any' at all costs

4. When we want a variable to have type that can't be inferred.

With `'any'` type, Typescript cannot help me out here.

```typescript
// When to use annotation
// 1. Function that returns a any type

const json = `{
  "x": 10,
  "y": 20
}`;

// coordinates has a type annotation of any
const coordinates = JSON.parse(json);

console.log(coordinates); // { x: 10, y: 20 }

coordinates.asdsadasdasdsa; // <-- Still works
```

##### The Fix

1. Add Type Annotation and that fixes it.

![Type Annotation Error](images/02-basic-types/type-annotation-error.png)

#### When we want a variable to have type that can't be inferred

```typescript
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
```

## Type Inference

1. Typescript tries to figure out what type of value a variable refers to.
2. Typescript guesses the type

### Details

1. If the declaration and initialization are on the same line, Typescript will figure out the type of the varaible for us.
2. `const color = 'red';` where,
   1. `const color` is the Variable declaration
   2. `'red';` is the Variable initialization
3. Variable Declaration --> Telling JS which container we intend to use;
4. Variable Initialization --> The first value we keep inside the container;
5. `let apples; apples = 5;`
   1. apples is inferred as type `any` which is bad
6. When the declaration and initialization are separate, we need the type annotation.

### When to use?

1. Always.
2. When declaration + initialization is on the same line, we rely upon Type Inference.

## Type Annotations for Functions

Code we add to tell Typescript what type of arguments a function will receive and what type of values it will return.

We are annotating the function it self now. The right side of the assignment.

```typescript
// Function
// Syntax: (<parameters>) => <return-type>
const logNumber: (i: number) => void = (i: number) => {
  console.log(i);
}
```

```typescript
// Without any types 'a' has any type
// const add = (a, b) => {

// };

const add = (a: number, b: number): number => {
  // If we get rid of this return statement
  // then Typescript complains
  return a + b;

  // Typescript can make sure that we return the correct value
  // We can very easily return 
  // return a - b;
  // Typescript will not complain. It does not vet logic
  // only the return data type.

  // Wrong return statement also results in TS complain
  // return 'sadsds';
};
```

When we write a function we will have to add Type annotations.
We DO NOT get any type inference on the function arguments.
`(a: number, b: number)`

Type inference does exist on the return type but we're not
going to use it. `return a + b;`

Type inference works, because it can infer the type from the datatype of the expression.

```typescript
const subtract = (a: number, b: number) => {
  return a - b;
}
```

But we should put the return type, otherwise Typescript
will not enforce the return type. It will infer that the
return type is void.

```typescript
const subtract = (a: number, b: number) => {
  a - b; // Missing the return statement
}
```

If we had the return type, then TS would complain and the
mistake will be caught.

```typescript
const subtract = (a: number, b: number): number => {
  return a - b;
}
```

### Annotations for Anoymous Functions

```typescript
const multiply = function (a: number, b: number): number => {
  return a * b;
}
```

### `void` and `never` types

```typescript
// void means no return type
const logger = (message: string): void => {
  console.log(message);

  // Following return statements work with the type void
  // return undefined;
  // OR
  // return;


  // Following return statements do not work
  // return null;
  // OR
  // return message;
}

// When a function throws then it never returns anything
// This can be indicated by the return type `never`
const throwError = (message: string): never => {
  throw new Error(message);
}

// If the function can return something, and sometimes
// throw an error then we we only specify the return
// type as the return value's type not never
const throwError1 = (message: string): string => {
  if (!message) {
    throw new Error('No error message');
  }

  return message;
}

const throwError2 = (message: string): void => {
  if (!message) {
    throw new Error('No message');
  }

  // This function does not return anything.
}
```

### Destructuring with Annotations

```typescript
const todaysWeather = {
  date: new Date(),
  weather: 'sunny'
};

// Inline Type Annotation
// const logWeather = (forecast: { date: Date; weather: string }): void => {
//   console.log(forecast.date);
//   console.log(forecast.weather);
// };

// Destructuring with Annotation
const logWeather = ({ date, weather }: { date: Date; weather: string }) => {
  console.log(date);
  console.log(weather);
}

logWeather(todaysWeather);
```

## Annotations around objects

```typescript
const profile = {
  name: "alex",
  age: 20,
  coords: {
    lat: 0,
    lng: 15,
  },

  setAge(age: number): void {
    this.age = age;
  },
};

// Annotation with Objects

// name is a global variable in window which conflicts
// as a result we get an error here
const { age, name }: { age: number; name: string } = profile;
const {
  coords: { lat, lng },
}: { coords: { lat: number; lng: number } } = profile;

```

## Type Inference for Functions

Typescript tries to figure out what type of value a function will return

## Arrays (with Types!)

1. Definition
   1. Typed Arrays - Arrays where each element is some consistent type of value
   2. With typed arrays we cannot store elements or other types in th array.
   3. Ex. If we make an array that is supposed to contain strings, we will only put strings in the array.
   4. If we try to put a number or boolean, we get an error message.
   5. If we want to put in other type of values, then we will have to add a special syntax for it.

```typescript
// Has an implicit Type Inference of string[]
const carMakers = ['ford', 'toyota', 'chevy'];

// To be explicit about this, we can add Type Annotation
// const carMakers: string[] = ['ford', 'toyota', 'chevy'];

// We have to explicitly put Type Annotation
// when initializing an array as the empty array
// const carMakers: string[] = [];

// We can also put complex objects inside arrays
// Type inference gives Date[]
const dates = [new Date(), new Date()];

// Two dimensional arrays
// Type inference gives string[][]
const carsByMake = [['f150'], ['corolla'], ['camaro']];
```

### Why do we need typed arrays?

1. TS can do type inference when extracting values from an array

```typescript
// Help with inference when extracting values
// Using pop() or index() TS will know the value is a string
// Type inference gives us string
const car = carMakers[0];

// Type inference gives us string | undefined
// Since for an empty array we will get undefined
const myCar = carMakers.pop();
```

2. TS can prevent us from adding incompatibile values to the array

```typescript
// Prevent incompatible values
carMakers.push(100); // X <-- Incompatible types
```

3. We can get help with 'map', 'forEach', 'reduce' functions

```typescript
// Help with 'map'
carMakers.map((car: string): string => {
  // We get a lot of help with autocomplete on the methods
  // on string
  return car;
});
```

4. Flexible - arrays can still contain multiple different types

```typescript
// Flexible types

// I want to store some date objects and strings
// Type inference gives (string | Date)[]
const importantDates = [new Date(), '2030-10-10'];

// Without the string TS thinks it is Date[]
// So we must annotate it
// Even if we initialize it with empty array, annotate it.
const importantDates1: (Date | string)[] = [new Date()];

// If we don;t annotate an empty array we get any[]
// which is dangerous and should be avoided at all costs.

importantDates1.push(new Date());
importantDates1.push('2025-11-11');

// Does not work
// importantDates.push(123); // X
```

### When to use typed arrays?

Any time we need to represent a collection of records with some arbitary sort order

## Tuples

1. Definition
   1. Array like structure where each element represents some property of a record.
   2. It contains multiple different properties to describe a single thing.
   3. Unlike array which contains just one kind of item.

Object representing a 'drink'

1. `color` --> `brown`
2. `carbonated` --> `true`
3. `sugar` --> `40`

We want to represent this in a slightly different way, using an array instead. Here we only store the values but not the labels. This is a tuple.

```typescript
[
  'brown',
  true,
  40
]
```

If we swap the order, then it will no longer make sense, this record will become meaningless.

```typescript
[
  40
  'brown',
  true,
]
```

This would mean, `color: 40` which is wrong.

```typescript
const drink = {
  color: 'brown',
  carbonated: true,
  sugar: 40,
};

// Below is still an array, it is not a tuple.
// We can still swap the order of the elements
// We need to prevent this
const pepsi = ['brown', true, 40];

// By doing below, the data model breaks down.
// We need to make sure that color, carbonated and sugar
// are present in its proper positions.
pepsi[0] = 40;
pepsi[2] = 'brown';

// Below is a tuple
const pepsiTuple: [string, boolean, number] = ['brown', true, 40];
// pepsiTuple[0] = 40; // X <-- This gives an error message

// Instead of in-lining the type annotation, we can create
// an type alias

// This does not create an array, just represents an
// annotation
type Drink = [string, boolean, number];
const sprite: Drink = ['clear', true, 40];
const tea: Drink = ['brown', false, 0];

// We will not be using tuples very often
```

### Why Tuples? 

1. We will not need to use this in TS very much.
2. If we're working with CSV files, then we will need this tuple.

```typescript
// What do those numbers mean to us?
// What is the purpose of this numbers?
// We cannot look at this, and understand what this data means?
const carSpecs: [number, number] = [400, 3354];

// But if we create an object then the meaning immediately
// is understood, since we are forced to put a key
const carStats = {
  horsepower: 400,
  weight: 3354,
};

// In general, when modeling a record, we would be using
// objects.
```