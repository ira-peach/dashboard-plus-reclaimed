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
import { noact } from './noact.js';

/**
 * @param {string} css - string of CSS rules 
 * @returns {Element} an HTML <style> element containing the given rules
 */
export const style = (css = '') => noact({
  tag: 'style',
  className: 'dbplus-style',
  innerText: css
});

/**
 * @param {string} str - space-separated string of one or more class names
 * @returns {string} string of conjoined [data-css~='selector'] selectors
 */
export const s = (str = '') => str.split(' ').map(sel => `[data-css~='${sel}']`).join('');

/**
 * @param {Element} target - element to copy class from
 * @param {string} className - decoded classname to copy
 * @returns {string} encoded classname corresponding to the input classname
 */
export const smartCopy = (target, className) => {
  const position = target.getAttribute('data-css').split(' ').indexOf(className);
  return target.classList.item(position) || '';
}
