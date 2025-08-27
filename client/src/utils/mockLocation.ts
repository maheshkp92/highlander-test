export function mockLocation(lat: number, lng: number) {
  const geolocation = {
    getCurrentPosition: (success: PositionCallback) => {
      success({
          coords: {
              latitude: lat,
              longitude: lng,
              accuracy: 1,
              altitude: null,
              altitudeAccuracy: null,
              heading: null,
              speed: null,
          } as GeolocationCoordinates,
          timestamp: Date.now(),
          toJSON: function () {
              throw new Error("Function not implemented.");
          }
      });
    },
    watchPosition: (success: PositionCallback) => {
      success({
          coords: {
              latitude: lat,
              longitude: lng,
              accuracy: 1,
              altitude: null,
              altitudeAccuracy: null,
              heading: null,
              speed: null,
          } as GeolocationCoordinates,
          timestamp: Date.now(),
          toJSON: function () {
              throw new Error("Function not implemented.");
          }
      });
      return 1; // fake watch ID
    },
    clearWatch: () => {},
  };

  // Replace the browser's geolocation with our mock
  Object.defineProperty(navigator, "geolocation", {
    value: geolocation,
    configurable: true,
  });
}
