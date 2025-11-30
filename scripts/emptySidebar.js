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
import { style, s } from './utility/style.js';
import { getOptions } from './utility/jsTools.js';

let collapseStyle;
const styleElement = style('');

export const main = async () => {
  ({ collapseStyle } = await getOptions('emptySidebar'));

  if (collapseStyle === 'never') return;

  const sidebar = document.querySelector(s('sidebar'));
  let empty = true;

  if (!sidebar) return;

  Array.from(sidebar.children[0].children).forEach(elem => {
    if (elem.style.display !== 'none' && elem.getBoundingClientRect().height > 0) empty = false;
  });

  if (empty || collapseStyle === 'force') {
    styleElement.innerText = `${s('sidebar')} { display: none; }`;
    document.body.append(styleElement);
  }
};

export const clean = async () => styleElement.remove();
