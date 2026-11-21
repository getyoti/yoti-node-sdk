import Media from './media.js';

/**
 * Abstract Image class.
 */
class Image extends Media {
  /**
   * @param {Buffer} content
   * @param {string} mimeType
   */
  constructor(content, mimeType) {
    if (new.target === Image) {
      throw new TypeError(
        'Image is an abstract class, so cannot be instantiated',
      );
    }
    super(content, mimeType);
  }
}

export default Image;
