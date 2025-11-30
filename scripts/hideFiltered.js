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
import { postFunction } from './utility/mutations.js';
import { s, style } from './utility/style.js';
import { timelineObject } from './utility/reactProps.js';
import { apiFetch } from './utility/tumblr.js';
import { getOptions } from './utility/jsTools.js';

const hiddenAttribute = 'data-hideFiltered-hidden';
const styleElement = style(`${s('listTimelineObject')}:has(article[${hiddenAttribute}]) { display: none; }`);
const postSelector = `[tabindex="-1"][data-id] article:not([${hiddenAttribute}])`;

let filterOptions, blockedStyle, blockedTerms, blockedTermList;
const blocked = {};

const reduceToText = (...content) => content.flat().filter(({ type }) => type === 'text').map(({ text }) => text).join(' ').toLowerCase();

const hideFilteredContent = async posts => {
  for (const post of posts) {
    if (filterOptions.content && post.querySelector(s('filteredScreen'))) {
      post.setAttribute(hiddenAttribute, '');
      continue;
    } else {
      const { blog, rebloggedFromUuid, rebloggedRootUuid, content, trail, askingName } = await timelineObject(post);

      if (filterOptions.blockedTerms && blockedTerms.length) {
        const text = reduceToText(content, ...trail.map(({ content }) => content));

        if (blockedTermList.some(term => text.includes(term))) {
          post.setAttribute(hiddenAttribute, '');
          continue;
        }
      }
      if (filterOptions.blocked) {
        let blogIdList = [];
        if (blockedStyle.parent && blog.uuid) blogIdList.push(blog.uuid);
        if (blockedStyle.rebloggedFrom && rebloggedFromUuid) blogIdList.push(rebloggedFromUuid);
        if (blockedStyle.root && rebloggedRootUuid) blogIdList.push(rebloggedRootUuid);
        if (blockedStyle.trail && trail.length) {
          const trailBlogNameList = trail.map(trailItem => trailItem.blog?.name || trailItem.broken_blog_name);
          blogIdList = blogIdList.concat(trailBlogNameList);
          if (askingName) blogIdList.push(askingName);
        }

        if (blogIdList.length === 0) continue;

        for (const blogId of blogIdList) {
          if (typeof blocked[blogId] === 'undefined') {
            blocked[blogId] = apiFetch(`/v2/blog/${blogId}/info`)
              .then(({ response: { blog } }) => blog.isBlockedFromPrimary)
              .catch(() => Promise.resolve(false));
          }

          const isBlocked = await blocked[blogId];
          if (isBlocked) {
            post.setAttribute(hiddenAttribute, '');
            break;
          }
        }
      }
    }
  }
};

export const main = async function () {
  ({ filterOptions, blockedStyle, blockedTerms } = await getOptions('hideFiltered'));

  blockedTermList = blockedTerms.toLowerCase().split(',').map(t => t.trim()).filter(t => t);

  postFunction.start(hideFilteredContent, postSelector);
  document.body.append(styleElement);
};

export const clean = async function () {
  postFunction.stop(hideFilteredContent);
  $(`[${hiddenAttribute}]`).removeAttr(hiddenAttribute);
  styleElement.remove();
};
