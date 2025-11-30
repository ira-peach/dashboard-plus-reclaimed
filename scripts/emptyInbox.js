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
import { apiFetch } from "./utility/tumblr.js";
import { mutationManager } from "./utility/mutations.js";
import { noact } from "./utility/noact.js";
import { s, smartCopy } from "./utility/style.js";

const customClass = 'dbplus-emptyInbox';
const targetSelector = `${s('main')}:has([data-timeline*="/v2/user/inbox"]) + ${s('sidebar')} aside`;
let sideBarClass, activeClass;

const empty = function () {
  apiFetch('/v2/user/inbox', { method: 'DELETE' });
}

const addEmptyButton = targets => {
  const target = targets.pop();

  sideBarClass = smartCopy(target.querySelector(s('sideBar')), 'sideBar');

  const button = noact({
    tag: 'ul',
    className: sideBarClass,
    style: 'margin-top: -60px;',
    children: {
      tag: 'li',
      style: 'background: rgba(var(--white-on-dark),.07);',
      className: activeClass,
      children: {
        style: 'width: 100%;',
        onclick: empty,
        children: 'Clear inbox'
      }
    }
  });

  target.append(button);
}

export const main = async () => {
  mutationManager.start(targetSelector, addEmptyButton);
};
export const clean = async () => {
  mutationManager.stop(addEmptyButton);
  $(`.${customClass}`).removeClass(customClass);
}
