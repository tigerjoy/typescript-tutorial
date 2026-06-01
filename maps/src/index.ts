// /// <reference types="@types/google.maps" />

// Named import
import { User } from './User';
import { Company } from './Company';
import { CustomMap } from './CustomMap';
// Default Import
// import red from './User';
// console.log(red);

const user = new User();
console.log(user);

const company = new Company();
console.log(company);

const mapDiv = document.getElementById('map');
if (mapDiv) {
  const customMap = new CustomMap(mapDiv);
  // customMap.addUserMarker(user);
  // customMap.addCompanyMarker(company);

  // user and company satisfy the properties
  // of the interface Mappable

  // This is an implicit check
  customMap.addMarker(user);
  customMap.addMarker(company);

  // new google.maps.Map(mapDiv, {
  //   zoom: 1,
  //   center: {
  //     lat: 0,
  //     lng: 0,
  //   },
  // });
}
