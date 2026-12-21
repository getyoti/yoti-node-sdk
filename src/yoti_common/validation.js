export default class Validation {
  /**
   * @param {*} value
   * @param {*} type
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static instanceOf(value, type, name) {
    if (!(value instanceof type)) {
      throw new TypeError(`${name} must be instance of ${type.name}`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   * @param {boolean} optional the value can be undefined
   *
   * @throws {TypeError}
   */
  static isString(value, name, optional = false) {
    if (typeof value === 'undefined' && optional) {
      return;
    }
    if (typeof value !== 'string') {
      throw new TypeError(`${name} must be a string`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   * @param {boolean} optional the value can be undefined
   *
   * @throws {TypeError}
   */
  static isStringDate(value, name, optional = false) {
    if (typeof value === 'undefined' && optional) {
      return;
    }

    const date = new Date(value);

    if (date.toString() === 'Invalid Date') {
      throw new TypeError(`${name} must be a date like string`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   * @param {boolean} optional the value can be undefined
   *
   * @throws {TypeError}
   */
  static isBoolean(value, name, optional = false) {
    if (typeof value === 'undefined' && optional) {
      return;
    }
    if (typeof value !== 'boolean') {
      throw new TypeError(`${name} must be a boolean`);
    }
  }

  /**
   * @param {Object} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static hasOnlyStringValues(value, name) {
    this.instanceOf(value, Object, 'value');
    Object.keys(value).forEach((key) => {
      if (typeof value[key] !== 'string') {
        throw new TypeError(`all values in ${name} must be a string`);
      }
    });
  }

  /**
   * @param {*} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isArray(value, name) {
    if (!Array.isArray(value)) {
      throw new TypeError(`${name} must be an array`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   * @param {boolean} optional the value can be undefined
   *
   * @throws {TypeError}
   */
  static isInteger(value, name, optional = false) {
    if (typeof value === 'undefined' && optional) {
      return;
    }
    if (!Number.isInteger(value)) {
      throw new TypeError(`${name} must be an integer`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isNumber(value, name) {
    if (typeof value !== 'number') {
      throw new TypeError(`${name} must be a number`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isPlainObject(value, name) {
    if (Object.prototype.toString.call(value) !== '[object Object]') {
      throw new TypeError(`${name} must be a plain object`);
    }
  }

  /**
   * @param {*} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static notNull(value, name) {
    if (value == null) {
      throw new TypeError(`${name} cannot be null`);
    }
  }

  /**
   * @param {*} values
   * @param {*} type
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isArrayOfType(values, type, name) {
    this.isArray(values, name);
    values.forEach((value) => {
      this.instanceOf(value, type, name);
    });
  }

  /**
   * @param {*} values
   * @param {Array} types
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isArrayOfTypes(values, types, name) {
    this.isArray(values, name);
    values.forEach((value) => {
      if (!types.some((type) => value instanceof type)) {
        const allowedTypes = types.map((type) => type.name).join(', ');
        throw new TypeError(
          `${name} must be an array containing any of the following types: ${allowedTypes}`,
        );
      }
    });
  }

  /**
   * @param {*} values
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isArrayOfStrings(values, name) {
    this.isArray(values, name);
    values.forEach((value) => {
      this.isString(value, `${name} items`);
    });
  }

  /**
   * @param {*} values
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static isArrayOfIntegers(values, name) {
    this.isArray(values, name);
    values.forEach((value) => {
      this.isInteger(value, `${name} items`);
    });
  }

  /**
   * @param {*} value
   * @param {*} limit
   * @param {string} name
   *
   * @throws {RangeError}
   */
  static notGreaterThan(value, limit, name) {
    this.isNumber(value, name);
    if (value > limit) {
      throw new RangeError(
        `'${name}' value '${value}' is greater than '${limit}'`,
      );
    }
  }

  /**
   * @param {*} value
   * @param {*} limit
   * @param {string} name
   *
   * @throws {RangeError}
   */
  static notLessThan(value, limit, name) {
    this.isNumber(value, name);
    if (value < limit) {
      throw new RangeError(
        `'${name}' value '${value}' is less than '${limit}'`,
      );
    }
  }

  /**
   * @param {string} value
   * @param {RegExp} regexp
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static matchesPattern(value, regexp, name) {
    this.instanceOf(regexp, RegExp, 'regexp');
    if (value === null || !regexp.test(value)) {
      throw new TypeError(
        `'${name}' value '${value}' does not match format '${regexp.toString()}'`,
      );
    }
  }

  /**
   * @param {*} value
   * @param {*} minLimit
   * @param {*} maxLimit
   * @param {string} name
   *
   * @throws {RangeError}
   */
  static withinRange(value, minLimit, maxLimit, name) {
    this.notLessThan(value, minLimit, name);
    this.notGreaterThan(value, maxLimit, name);
  }

  /**
   * @param {*} value
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static notNullOrEmpty(value, name) {
    if (value === undefined || value == null || value.length <= 0) {
      throw new TypeError(`${name} cannot be null or empty`);
    }
  }

  /**
   * @param {*} value
   * @param {array} acceptedValues
   * @param {string} name
   *
   * @throws {TypeError}
   */
  static oneOf(value, acceptedValues, name) {
    this.isArray(acceptedValues, 'acceptedValues');
    if (!acceptedValues.includes(value)) {
      throw new Error(`${name} is not an accepted value`);
    }
  }
}
