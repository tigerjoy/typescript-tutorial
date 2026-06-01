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
