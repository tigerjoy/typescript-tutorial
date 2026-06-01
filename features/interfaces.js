"use strict";
const oldCivic = {
    name: 'Civic',
    year: 2000,
    broken: true,
};
// This type annotiation is really long.
// If we added more functions, then we would have to
// duplicate this, and this file would become unreadable.
// This is where interfaces come in handy to define the type
// once and use if every where.
// const printVehicle = (vehicle: {
//   name: string;
//   year: number;
//   broken: boolean;
// }): void => {
//   console.log(`Name: ${vehicle.name}`);
//   console.log(`Year: ${vehicle.year}`);
//   console.log(`Broken?: ${vehicle.broken}`);
// };
// printVehicle(oldCivic);
// To call this function we must provide an object
// that satisfies the requirement of the Vehicle interface
// Therefore, we are allowed to pass in the oldCivic variable
const printVehicle = (vehicle) => {
    console.log(`Name: ${vehicle.name}`);
    console.log(`Year: ${vehicle.year}`);
    console.log(`Broken?: ${vehicle.broken}`);
};
printVehicle(oldCivic);
