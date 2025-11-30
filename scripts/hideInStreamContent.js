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
import { mutationManager, postFunction } from './utility/mutations.js';
import { timelineObject } from './utility/reactProps.js';

const blogRecSelector = `${s('listTimelineObject')}:has(${s('blogLinkRecommendationWrapper')})`;
const tagRecSelector = `${s('listTimelineObject')}:has(${s('tagCard')})`;
const blazedSelector = `${s('listTimelineObject')}:has([href="#managed-icon__badge-blaze"])`;
const adSelector = `${s('listTimelineObject')}:has(${s('adTimelineObject')},${s('adMeatballMenu')})`;
const communitiesRecSelector = `${s('listTimelineObject')}:has(${s('communityCard')})`;
const hiddenClass = 'dbplus-hiddenInStream';
const checkedClass = 'dbplus-notCommunityRec';
const styleElement = style(`
  [data-cell-id*="timelineObject:title"]:has(+ [data-cell-id] .${hiddenClass}) ${s('listTimelineObject')},
    .${hiddenClass} { display: none !important; }
`);

const hideInStreamElements = elements => $(elements).addClass(hiddenClass);
const hideCommunityPosts = posts => posts.forEach(async post => {
  const { recommendationReason, community } = await timelineObject(post);
  if (recommendationReason && community && recommendationReason.icon === 'community' && !community.isMember) post.classList.add(hiddenClass);
  else post.classList.add(checkedClass);
})

const run = ({ blogRecommendations, tagRecommendations, blazedContent, inStreamAds, communities, communityPosts }) => {
  const selectors = [];

  if (blogRecommendations) selectors.push(blogRecSelector);
  if (tagRecommendations) selectors.push(tagRecSelector);
  if (blazedContent) selectors.push(blazedSelector);
  if (inStreamAds) selectors.push(adSelector);
  if (communities) selectors.push(communitiesRecSelector);

  if (communityPosts) postFunction.start(hideCommunityPosts, `:not(.${checkedClass})`);
  else postFunction.stop(hideCommunityPosts);

  if (selectors.length) {
    mutationManager.start(selectors.join(','), hideInStreamElements);
  }
};

export const main = async () => {
  const preferences = await getOptions('hideInStreamContent');

  run(preferences);
  document.body.append(styleElement);
};

export const clean = async () => {
  mutationManager.stop(hideInStreamElements);
  mutationManager.stop(hideCommunityPosts);
  $(`.${hiddenClass}`).removeClass(hiddenClass);
  styleElement.remove();
};

export const update = async preferences => run(preferences);
