import DeviceLocation from './device.location.js';

/**
 * Defines an expected device location constraint.
 *
 * @class LocationConstraintContent
 */
export default class LocationConstraintContent {
  constructor(latitude, longitude, radius, maxUncertainty) {
    /** @private */
    this.expectedDeviceLocation = new DeviceLocation(
      latitude,
      longitude,
      radius,
      maxUncertainty,
    );
  }

  /**
   * @returns {DeviceLocation}
   */
  getExpectedDeviceLocation() {
    return this.expectedDeviceLocation;
  }

  /**
   * Returns serialized data for JSON.stringify()
   */
  toJSON() {
    return {
      expected_device_location: this.getExpectedDeviceLocation(),
    };
  }
}
