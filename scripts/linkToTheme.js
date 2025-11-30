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
import { mutationManager } from './utility/mutations.js';
import { s } from './utility/style.js';

const customClass = 'dbplus-customTheme';
const avatarSelector = `${s('avatar')} ${s('blogLink')}:has(${s('avatarImage')}):not(.${customClass}):not(:has(${s('hasGradient')}))`;
const headerSelector = `:is(${s('postHeader')},${s('trailHeader')}) :is(${s('blogLink')},${s('permalink')},.dbplus-rebloggedFrom):not(.${customClass},:has(${s('avatarImage')}))`;

const blogRegex = /\/([\w\d-]+)(?:\/(\d+)(?:\/[\w\d-]+)?)?$/;

let linkOptions;

const fixLinks = links => links.forEach(link => {
  const a = blogRegex.exec(link?.href);
  if (!a) return;
  const [_, blog, postId] = a;
  const newHref = `https://${blog}.tumblr.com` + (postId ? `/post/${postId}` : '');
  const newLink = link.cloneNode(true); // cloning to remove navigation event listeners
  newLink.href = newHref;
  newLink.classList.add(customClass);
  newLink.oldHref = link.href;

  link.replaceWith(newLink);
});

export const main = async () => {
  ({ linkOptions } = await getOptions('linkToTheme'));
  if (!linkOptions.avatars && !linkOptions.headers) return;

  const selector = (linkOptions.avatars ? avatarSelector : '') + (linkOptions.avatars && linkOptions.headers ? ' , ' : '') + (linkOptions.headers ? headerSelector : '');
  mutationManager.start(selector, fixLinks);
};
export const clean = async () => {
  mutationManager.stop(fixLinks);
}
