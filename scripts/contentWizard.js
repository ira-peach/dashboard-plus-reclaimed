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
import { getOptions } from './utility/jsTools.js';
import { style, s } from './utility/style.js';

const styleElement = style('');

const run = ({ width, justify }) => {
  styleElement.innerText = `
    @media (min-width: 990px) {
      :is(${s('main')}:not(:has(${s('masonry')})), :is(${s('postColumn')},${s('postsColumn')}):not(:has(${s('masonry')})))
        { max-width: ${width}px !important; }
      #base-container[data-navigation="horizontal"]:not(:has(${s('masonry')})) {
        ${s('mainContentWrapper')} { width: 100%; }
        ${s('mainContentWrapper')} > ${s('container')} { justify-content: ${justify}; }
      }
      #base-container:not([data-navigation="horizontal"]):not(:has(${s('masonry')})) {
        ${s('mainContentWrapper')} { width: ${width + 370}px; }
        ${s('bluespaceLayout')} > div { justify-content: ${justify}; }
      }
    }
  `;

};

export const main = async () => {
  const preferences = await getOptions('contentWizard');
  run(preferences);

  document.body.append(styleElement);
};

export const clean = async () => styleElement?.remove();

export const update = async preferences => run(preferences);
