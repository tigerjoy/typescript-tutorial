/// <reference types="@types/google.maps" />

// This is a value as well as a type
// A class has this nature
// import { Company } from './Company';
// import { User } from './User';

// Instructions to every other class
// on how they can be an argument to `addMarker`
interface Mappable {
  location: {
    lat: number;
    lng: number;
  };
  color: string;

  markerContent(): string;
}

class CustomMap {
  // We want to prevent access to this
  // property
  private googleMap: google.maps.Map;

  constructor(mapDiv: HTMLElement) {
    this.googleMap = new google.maps.Map(mapDiv, {
      zoom: 1,
      mapId: '1',
      center: {
        lat: 0,
        lng: 0,
      },
    });
  }

  // BAD CODE
  // We should create two different methods
  // for adding a marker.
  // addUserMarker(user: User): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: user.location.lat,
  //       lng: user.location.lng,
  //     },
  //   });
  // }

  // addCompanyMarker(company: Company): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: company.location.lat,
  //       lng: company.location.lng,
  //     },
  //   });
  // }

  // GOOD CODE
  // addUserMarker(mappable: User | Company): void {
  //   const marker = new google.maps.marker.AdvancedMarkerElement({
  //     map: this.googleMap,
  //     position: {
  //       lat: mappable.location.lat,
  //       lng: mappable.location.lng,
  //     },
  //   });
  // }

  // BEST CODE
  // No longer a user or company, it is a generic
  // addMarker() method now
  addMarker(mappable: Mappable): void {
    const marker = new google.maps.marker.AdvancedMarkerElement({
      map: this.googleMap,
      position: {
        lat: mappable.location.lat,
        lng: mappable.location.lng,
      },
    });

    marker.addEventListener('click', (ev) => {
      const infoWindow = new google.maps.InfoWindow({
        content: mappable.markerContent(),
      });

      infoWindow.open(this.googleMap, marker);
    });
  }
}

export { CustomMap, Mappable };
