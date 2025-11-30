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
import { noact } from './utility/noact.js';
import { mutationManager } from './utility/mutations.js';
import { timelineObject } from './utility/reactProps.js';
import { s } from './utility/style.js';
import { addUrlPopover, svgIcon } from './utility/dashboardElements.js';
import { keyToClasses, navigate, translate } from './utility/tumblr.js';
import { postSelector } from './utility/document.js';

const NEWDASH = () => !!document.querySelector(s('userBlock')); // Quick 'n dirty check

const customClass = 'dbplus-revertHeaders'
const headerSelector = `[data-timeline-id]:not([data-route="user/inbox"]) [data-id] article header:not(.${customClass}):has(${s('attribution')},${s('headline')})`;

function navigateWrapper(event) {
  event.preventDefault();
  event.stopPropagation();

  const postUrl = new URL(event.target.href);

  navigate(postUrl.pathname);
}

const reblogIcon = () => noact({
  tag: 'span',
  className: 'dbplus-reblogIcon',
  children: svgIcon('reblog-compact', 15, 15)
});
const newRebloggedFrom = parentPostUrl => noact({
  tag: 'a',
  href: parentPostUrl,
  onclick: navigateWrapper,
  title: translate('View previous reblog'),
  className: 'dbplus-rebloggedFrom',
  children: parentPostUrl.split('/')[3]
});

const revertHeaders = headers => {
  headers.forEach(async header => {
    if (header.querySelector(s('attribution'))) legacyRevertHeader(header);
    else {
      const post = header.closest(postSelector);
      const { parentPostUrl } = await timelineObject(post);

      if (parentPostUrl) {
        const rebloggedFrom = newRebloggedFrom(parentPostUrl);
        addUrlPopover(rebloggedFrom);
        const title = header.querySelector(`${s('headline')}>${s('title')}`);
        title?.insertAdjacentElement('afterend', rebloggedFrom);
        rebloggedFrom.before(reblogIcon());
      }

      post.classList.add(customClass);
    }
  })
};

const legacyRevertHeader = async header => {
  const post = header.closest(postSelector);
  const { parentPostUrl } = await timelineObject(post);
  const attribution = header.querySelector(s('attribution'));
  let rebloggedFrom = attribution.querySelector(s('rebloggedFromName'));
  let addingNewRebloggedFrom = false;
  let rebloggedFromName;

  if (parentPostUrl) rebloggedFromName = parentPostUrl.split('/')[3];
  if (!rebloggedFrom && rebloggedFromName) {
    const labels = post.querySelectorAll(`:scope ${s('username')} ${s('label')}`);

    if (labels.length !== 0) {
      addingNewRebloggedFrom = true;
      const classes = keyToClasses('rebloggedFromName');
      rebloggedFrom = [...labels].find(node => node.querySelector(s('attribution')).innerText === rebloggedFromName).cloneNode(true);
      addUrlPopover(rebloggedFrom.querySelector('a'));
      const follow = rebloggedFrom.querySelector(s('followButton'));

      classes.push('dbplus-rebloggedFrom');
      rebloggedFrom.classList.add(...classes);
      $(rebloggedFrom.querySelector(s('attribution'))).css({ color: 'rgba(var(--black),.65)' });
      if (follow) $(follow).hide();
    }
  }

  [...attribution.childNodes].filter(node => node.nodeName === '#text').forEach(function (node) { node.textContent = '' });
  if (addingNewRebloggedFrom) attribution.append(rebloggedFrom);
  if (rebloggedFrom && !header.querySelector('dbplus-reblogIcon')) rebloggedFrom.before(reblogIcon());

  post.classList.add(customClass);
};

export const main = async () => {
  mutationManager.start(headerSelector, revertHeaders);
}

export const clean = async () => {
  mutationManager.stop(revertHeaders);

  $('.dbplus-rebloggedFrom').remove();
  NEWDASH() ? $('.dbplus-reblogIcon').remove() : $('.dbplus-reblogIcon').replaceWith(`${translate('reblogged')}`);
  $(`.${customClass}`).removeClass(customClass);
}
