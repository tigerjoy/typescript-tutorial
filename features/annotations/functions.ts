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

const subtract = (a: number, b: number) => {
  a - b;
}

function divide(a: number, b: number): number {
  return a / b;
}

const multiply = function (a: number, b: number): number {
  return a * b;
}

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

