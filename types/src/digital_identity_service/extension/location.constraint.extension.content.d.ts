/**
 * Defines an expected device location constraint.
 *
 * @class LocationConstraintContent
 */
export default class LocationConstraintContent {
    constructor(latitude: any, longitude: any, radius: any, maxUncertainty: any);
    /** @private */
    private expectedDeviceLocation;
    /**
     * @returns {DeviceLocation}
     */
    getExpectedDeviceLocation(): DeviceLocation;
    /**
     * Returns serialized data for JSON.stringify()
     */
    toJSON(): {
        expected_device_location: DeviceLocation;
    };
}
import DeviceLocation from './device.location.js';
