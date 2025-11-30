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
import { translate } from './utility/tumblr.js';

const badgeSelector = `${s('badgesContainer')},${s('peeprHeaderBadgesWrapper')}`;
const tipSelector = `${s('targetWrapperFlex')}:has(button[aria-label='${translate('Tip')}']),button[aria-label='${translate('Tip button')}']`;
const blazeSelector = `:is(${s('controlIcon')}:has(button[aria-label='${translate('Blaze')}']),${s('blazeControl')})`;
const followSelector = `article button[aria-label='${translate('Follow')}'],${s('userRow')}>${s('rightContent')}>${s('button')}`;
const styleElement = style('');

const run = ({ badges, tips, blaze, follow }) => {
  const selectors = [];

  if (badges) selectors.push(badgeSelector);
  if (tips) selectors.push(tipSelector);
  if (blaze) selectors.push(blazeSelector);
  if (follow) selectors.push(followSelector);

  styleElement.innerText = `${selectors.join(',')} { display: none !important; }`;
};

export const main = async () => {
  const preferences = await getOptions('hideInPosts');
  run(preferences)
  document.body.append(styleElement);
};

export const clean = async () => styleElement.remove();

export const update = async preferences => run(preferences);
