import Validation from '../../../../yoti_common/validation.js';
import TrackedDeviceEventResponse from './tracked.device.event.response.js';

class TrackedDevicesResponse {
  /**
   * @param {{}[]} response
   */
  constructor(response) {
    Validation.isArray(response, 'tracked devices');
    /** @private */
    this.deviceEvents = response.map(
      (item) => new TrackedDeviceEventResponse(item),
    );
  }

  /**
   * Returns the list of tracked device events.
   *
   * @returns {TrackedDeviceEventResponse[]}
   */
  getDeviceEvents() {
    return this.deviceEvents;
  }
}

export default TrackedDevicesResponse;
