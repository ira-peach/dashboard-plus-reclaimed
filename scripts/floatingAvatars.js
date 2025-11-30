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
import { mutationManager, postFunction } from './utility/mutations.js';
import { getOptions } from './utility/jsTools.js';
import { noact } from './utility/noact.js';
import { primaryBlogName } from './utility/user.js';
import { translate } from './utility/tumblr.js';
import { s, style } from './utility/style.js';
import { addUrlPopover } from './utility/dashboardElements.js';

let scroll, showOwnAvatar;
const staticStyleElement = style(`.dbplus-stickyContainer > ${s('avatarContainer')} { position: static !important; }`);
const customClass = 'dbplus-floatingAvatars';
const postSelector = `${s('main')} > :not(${s('blogTimeline')}) [data-timeline-id]:not([data-timeline-id*='posts/'],${s('masonry')}) [tabindex='-1']:not([data-css*='masonryTimelineObject']) article:not(.${customClass})`;
const avatarSelector = postSelector + ` :is(${s('postHeader')} ${s('avatarContainer')},header > ${s('avatar')})`;
const userAvatar = noact({
  className: 'dbplus-avatarWrapperOuter dbplus-userAvatarWrapper',
  children: {
    className: 'dbplus-avatarWrapper',
    role: 'figure',
    ariaLabel: translate('avatar'),
    children: {
      tag: 'span',
      className: 'dbplus-targetWrapper',
      children: {
        href: `https://${primaryBlogName}.tumblr.com/`,
        title: primaryBlogName,
        rel: 'noopener',
        children: {
          className: 'dbplus-avatarInner',
          children: {
            className: 'dbplus-avatarWrapperInner',
            children: {
              className: 'dbplus-placeholder',
              children: {
                class: 'dbplus-avatarImage',
                srcset: `https://api.tumblr.com/v2/blog/${primaryBlogName}/avatar/64 64w,
                        https://api.tumblr.com/v2/blog/${primaryBlogName}/avatar/96 96w,
                        https://api.tumblr.com/v2/blog/${primaryBlogName}/avatar/128 128w,
                        https://api.tumblr.com/v2/blog/${primaryBlogName}/avatar/512 512w`,
                sizes: '64px',
                alt: translate('Avatar'),
                loading: 'eager'
              }
            }
          }
        }
      }
    }
  }
});
const addUserPortrait = () => {
  const bar = document.querySelector(`${s('postColumn')} > ${s('bar')}`);
  if (bar) {
    bar.prepend(userAvatar);
    addUrlPopover(userAvatar.querySelector('a'));
  }
};
const addScrollingAvatars = avatars => {
  for (const avatar of avatars) {
    const post = avatar.closest(postSelector);
    if (!post || post.matches(s('masonryTimelineObject'))) return;

    const stickyContainer = noact({ className: 'dbplus-stickyContainer' });

    post.prepend(stickyContainer);
    stickyContainer.append(avatar);
    avatar.querySelector(`${s('targetWrapper')} img`).sizes = '64px';
    avatar.querySelectorAll(`${s('subAvatarTargetWrapper')} img`).forEach(img => img.sizes = '32px');
    post.classList.add(customClass);
  }
};

export const main = async () => {
  if (window.innerWidth < 990) return;

  mutationManager.start(avatarSelector, addScrollingAvatars);

  ({ scroll, showOwnAvatar } = await getOptions('floatingAvatars'));

  if (!scroll) document.body.append(staticStyleElement);
  if (showOwnAvatar) addUserPortrait();
};

export const clean = async () => {
  mutationManager.stop(addScrollingAvatars);

  document.querySelectorAll(`.dbplus-stickyContainer > ${s('avatar')} ${s('targetWrapper')} img`)?.forEach(img => img.sizes = '32px');
  document.querySelectorAll(`.dbplus-stickyContainer > ${s('avatar')} ${s('subAvatarTargetWrapper')} img`).forEach(img => img.sizes = '16px');
  document.querySelectorAll(`.${customClass}`).classList.remove(customClass);
  document.querySelectorAll('.dbplus-userAvatarWrapper').forEach(e => e.remove());
  document.querySelectorAll(`.dbplus-stickyContainer > ${s('avatar')}`).forEach(avatar => avatar.closest('article').querySelector('header').prepend(avatar));
  document.querySelectorAll('.dbplus-stickyContainer').forEach(e => e.remove());
  staticStyleElement.remove();
};

export const update = async preferences => {
  ({ scroll, showOwnAvatar } = preferences);

  if (!scroll) document.body.append(staticStyleElement);
  else staticStyleElement.remove();
  if (showOwnAvatar) addUserPortrait();
  else $('.dbplus-userAvatarWrapper').remove();
};
