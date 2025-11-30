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
const homeBadgeSelector = `[data-title="Home"] ${s('notificationBadge')}`;
const activityBadgeSelector = `[data-title="Activity"] ${s('notificationBadge')}`;
const inboxBadgeSelector = `[data-title="Inbox"] ${s('notificationBadge')}`;
const messagingBadgeSelector = `[data-title="Messages"] ${s('notificationBadge')}, ${s('notification')} [role="status"]${s('notificationBadge')}`;

const title = document.querySelector('title');
const modifyTitle = () => title.innerText = title.innerText.replace(/\([\d]+[+]?\)[\s]?/, '');
const titleObserver = new MutationObserver(modifyTitle);

export const main = async () => {
  const { posts, postsOnTab, activity, inbox, messaging } = await getOptions('hideUnread');
  const selectors = [];

  if (posts) selectors.push(homeBadgeSelector);
  if (activity) selectors.push(activityBadgeSelector);
  if (inbox) selectors.push(inboxBadgeSelector);
  if (messaging) selectors.push(messagingBadgeSelector);
  if (postsOnTab) {
    modifyTitle();
    titleObserver.observe(title, { subtree: true, characterData: true });
  } else titleObserver.disconnect();

  if (selectors.length) {
    styleElement.innerText = `${selectors.join(',')} { display: none !important; }`;
    document.body.append(styleElement);
  }
};

export const clean = async () => {
  styleElement.remove();
  titleObserver.disconnect();
};
