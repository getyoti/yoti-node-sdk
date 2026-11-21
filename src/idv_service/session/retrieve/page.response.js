import Validation from '../../../yoti_common/validation.js';
import FrameResponse from './frame.response.js';
import MediaResponse from './media.response.js';

class PageResponse {
  constructor(page) {
    Validation.isString(page.capture_method, 'capture_method', true);
    /** @private */
    this.captureMethod = page.capture_method;

    if (page.media) {
      /** @private */
      this.media = new MediaResponse(page.media);
    }

    if (page.frames) {
      Validation.isArray(page.frames, 'frames');
      /** @private */
      this.frames = page.frames.map((frame) => new FrameResponse(frame));
    } else {
      /** @private */
      this.frames = [];
    }

    if (page.extraction_image_ids) {
      Validation.isArray(page.extraction_image_ids, 'extraction_image_ids');
      /** @private */
      this.extractionImageIds = page.extraction_image_ids;
    } else {
      /** @private */
      this.extractionImageIds = [];
    }
  }

  /**
   * @returns {string}
   */
  getCaptureMethod() {
    return this.captureMethod;
  }

  /**
   * @returns {MediaResponse}
   */
  getMedia() {
    return this.media;
  }

  /**
   * @returns {FrameResponse[]}
   */
  getFrames() {
    return this.frames;
  }

  /**
   * @returns {string[]}
   */
  getExtractionImageIds() {
    return this.extractionImageIds;
  }
}

export default PageResponse;
