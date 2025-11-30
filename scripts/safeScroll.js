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
import { getOptions } from './utility/jsTools.js';
import { timelineObject } from './utility/reactProps.js';
import { s } from './utility/style.js';

const normalizeRegex = /[^\w-,]/g;
const customClass = 'dbplus-safeScroll-filtered';
const hiddenAttribute = 'data-safeScroll-hidden';
const postSelector = `[data-id] article:not(.${customClass})`;
const avatarSelector = `${s('avatar')}:not([style])`;
const avatarInnerSelector = s('avatarWrapperInner');
const mediaSelector = `${s('videoBlock')},${s('imageBlock')},${s('linkCard')} ${s('header withImage')},${s('albumImage')}`;
const textSelector = `${s('rows')}:not(${s('root')} div):has(${s('textBlock')})`;

let blogAvatars, media, text, inheritCommunityLabels, filterBlogs, blogList, tagList, hideStyle, dispelStyle, filterBlogList, filterTagList;

const isFilteredBlog = blog => filterBlogList.length ? filterBlogList.includes(blog) : false;
const hasFilteredTag = tags => tags.some(tag => filterTagList.includes(tag));
const removeOnClick = event => {
  event.preventDefault();
  event.stopPropagation();
  event.target.closest(`[${hiddenAttribute}]`).removeEventListener('click', removeOnClick);
  event.target.closest(`[${hiddenAttribute}]`).removeAttribute(hiddenAttribute);
}
const filterPosts = async posts => {
  for (const post of posts) {
    const { blogName, rebloggedFromName, rebloggedRootName, askerName, communityLabels, tags, trail } = await timelineObject(post);
    const trailBlogs = trail.map(({ blog, brokenBlog }) => blog ? blog.name : brokenBlog.name);

    if ((filterBlogs.parent && isFilteredBlog(blogName))
      || (rebloggedFromName && filterBlogs.rebloggedFrom && isFilteredBlog(rebloggedFromName))
      || (filterBlogs.root && isFilteredBlog(rebloggedRootName))
      || (filterBlogs.trail && (trailBlogs.some(blog => isFilteredBlog(blog)) || isFilteredBlog(askerName)))
      || (inheritCommunityLabels && communityLabels.hasCommunityLabel)
      || (hasFilteredTag(tags))) {
      post.classList.add(customClass);

      /* console.log((filterBlogs.parent && isFilteredBlog(blogName)),
        (rebloggedFromName && filterBlogs.rebloggedFrom && isFilteredBlog(rebloggedFromName)),
        (filterBlogs.root && isFilteredBlog(rebloggedRootName)),
        (filterBlogs.trail && (trailBlogs.some(blog => isFilteredBlog(blog)) || isFilteredBlog(askerName))),
        (inheritCommunityLabels && communityLabels.hasCommunityLabel),
        (hasFilteredTag(tags))); */

      if (blogAvatars === 'all') post.querySelectorAll(avatarInnerSelector).forEach(avatar => avatar.setAttribute(hiddenAttribute, hideStyle));
      else if (blogAvatars === 'filtered') post.querySelectorAll(avatarSelector).forEach(avatar => {
        const blog = avatar.querySelector('[title]').getAttribute('title');
        if (isFilteredBlog(blog)) avatar.querySelector(avatarInnerSelector).setAttribute(hiddenAttribute, hideStyle);
      });

      if (hideStyle === 'hidePost') post.setAttribute(hiddenAttribute, hideStyle);
      else {
        if (media) post.querySelectorAll(mediaSelector).forEach(media => media.setAttribute(hiddenAttribute, hideStyle));
        if (text) post.querySelectorAll(textSelector).forEach(text => text.setAttribute(hiddenAttribute, hideStyle));
      }

      if (dispelStyle === 'click') post.querySelectorAll(`[${hiddenAttribute}]`).forEach(content => content.addEventListener('click', removeOnClick));
    }
  }
};

export const main = async () => {
  ({
    blogAvatars,
    media,
    text,
    inheritCommunityLabels,
    filterBlogs,
    blogList,
    tagList,
    hideStyle,
    dispelStyle
  } = await getOptions('safeScroll'));

  filterBlogList = blogList.toLowerCase().replace(normalizeRegex, '').split(',').filter(item => item);
  filterTagList = tagList.toLowerCase().replace(normalizeRegex, '').split(',').filter(item => item);

  postFunction.start(filterPosts, postSelector);
};

export const clean = async () => {
  $(`.${customClass}`).removeClass(customClass);
  $(`[${hiddenAttribute}]`).removeAttr(hiddenAttribute);
  postFunction.stop(filterPosts);
};
