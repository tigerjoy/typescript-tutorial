const today = new Date();
console.log('Current month is:', today.getMonth() + 1);

// TypeScript infers the type from the assigned value
const person = {
  age: 20
};

class Color {

}

// Has access to all the properties + methods
// that Color class has
const red = new Color();