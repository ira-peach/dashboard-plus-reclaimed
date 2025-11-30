// Copyright 2025 dragongirlsnout
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the “Software”), to
// deal in the Software without restriction, including without limitation the
// rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
// sell copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
const upperFirst = string => {
  return string[0].toUpperCase() + string.slice(1);
};

/**
 * @param {string} string
 * @returns words in the string
 */
export const words = string => string.replace(/\W/g, '_')
  .replace(/([a-z])([A-Z])/g, '$1_$2')
  .replace(/(\D)(\d)/g, '$1_$2')
  .replace(/(\d)(\D)/g, '$1_$2')
  .split('_').filter((w) => w !== '');

/**
 * @param {string} string - String to convert
 * @returns The string in camelCase
 */
export const camelCase = string => words(string).reduce((result, word, index) => {
  word = word.toLowerCase();
  return result + (index ? upperFirst(word) : word);
}, '');

/**
 * @param {string} string - String to convert
 * @returns The string in snake_case
 */
export const snakeCase = string => words(string).reduce((result, word, index) => result + (index ? '_' : '') + word.toLowerCase(), '');

const deepConvertKeys = (content, caseConverter) => {
  if (content instanceof Array) {
    return content.map((nextLevel) => deepConvertKeys(nextLevel, caseConverter));
  }

  if (typeof content === 'object' && content !== null) {
    return Object.keys(content).reduce((result, key) => {
      const convertedKey = caseConverter(key);
      let value = content[key];

      if (typeof value === 'object') {
        value = deepConvertKeys(value, caseConverter);
      }

      result[convertedKey] = value;

      return result;
    }, {});
  }

  return content;
}

/**
 * Converts an object's keys to camelCase, removing non-alphanumerical characters
 * @param {object} obj - Object to convert
 * @returns The object with non-alphanumeric characters removed, in camelCase
 */
export const keysToCamelCase = obj => deepConvertKeys(obj, camelCase);

/**
 * @param {object} obj - Object to convert
 * @returns The object with non-alphanumeric characters removed, in snake_case
 */
export const keysToSnakeCase = obj => deepConvertKeys(obj, snakeCase);
