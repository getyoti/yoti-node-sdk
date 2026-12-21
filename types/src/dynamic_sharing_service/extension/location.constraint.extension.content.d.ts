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
     * @returns {Object} data for JSON.stringify()
     */
    toJSON(): any;
}
import DeviceLocation from './device.location.js';
