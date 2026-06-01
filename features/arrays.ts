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

// Help with inference when extracting values
// Using pop() or index() TS will know the value is a string
// Type inference gives us string
const car = carMakers[0];

// Type inference gives us string | undefined
// Since for an empty array we will get undefined
const myCar = carMakers.pop();

// Prevent incompatible values
// carMakers.push(100);

// Help with 'map'
carMakers.map((car: string): string => {
  // We get a lot of help with autocomplete on the methods
  // on string
  return car;
});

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
