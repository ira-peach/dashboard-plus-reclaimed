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
import { style } from './utility/style.js';

const styleElement = style('');

const newToOldRgb = rgba => { // tumblr uses the old rgb format, rgba(r,g,b,a), whereas dbplus internals use the new format, rgb(r g b / a)
  const [r, g, b] = rgba.replace(/[^\d]/g, ' ').replace(/\s{2,}/g, ' ').trim().split(' ');
  return `${r},${g},${b}`;
}

const run = preferences => {
  const colors = Object.fromEntries(Object.entries(preferences).filter(([key]) => key !== 'menuTheme').map(([key, color]) => [key, newToOldRgb(color)]));
  styleElement.innerText = `
    :root {
      --black: ${colors.black} !important;
      --white: ${colors.white} !important;
      --white-on-dark: ${colors.whiteOnDark} !important;
      --navy: ${colors.navy} !important;
      --red: ${colors.red} !important;
      --orange: ${colors.orange} !important;
      --yellow: ${colors.yellow} !important;
      --green: ${colors.green} !important;
      --blue: ${colors.blue} !important;
      --purple: ${colors.purple} !important;
      --pink: ${colors.pink} !important;
      --accent: rgba(${colors.accent}, 1) !important;

      --color-primary-link: rgb(${colors.accent}) !important;
      --unread-tint: rgba(${colors.accent}, .1) !important;
      --unread-tint-hover: rgba(${colors.accent}, .2) !important;

      --chrome: rgba(${colors.navy}, 1) !important;
      --chrome-ui: rgba(${colors.accent}, 1) !important;
      --chrome-ui-hover: color-mix(in srgb, rgb(${colors.accent}), white 10%) !important;
      --chrome-ui-pressed: color-mix(in srgb, rgb(${colors.accent}), white 20%) !important;
    }
  `;
};

export const main = async () => {
  const preferences = await getOptions('customColors');

  run(preferences);
  document.body.append(styleElement);
}

export const clean = async () => styleElement.remove();

export const update = async preferences => run(preferences);
