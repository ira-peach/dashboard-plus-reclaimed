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
import { apiFetch } from './tumblr.js';
import { getIndexedBlogs, updateData } from './database.js';

const fetchedUserInfo = await apiFetch('/v2/user/info').catch((error) => {
  console.error(error);
  return { response: {} };
});

/**
 * {object?} userInfo - The /v2/user/info API endpoint
 */
export const userInfo = fetchedUserInfo.response.user;

/**
 * {object[]} userBlogs - Array of blogs the user has posting permissions for
 */
export const userBlogs = userInfo?.blogs ?? [];

/**
 * {string[]} userBlogNames - Array of blog names the user has posting permissions for
 */
export const userBlogNames = userBlogs.map(blog => blog.name);

/**
 * {object?} primaryBlog - The user's main blog
 */
export const primaryBlog = userBlogs.find(blog => blog.primary === true);

/**
 * {string?} primaryBlogName - The user's main blog name
 */
export const primaryBlogName = primaryBlog?.name;

/**
 * {object[]} adminBlogs - Array of blogs the user has admin permissions for
 */
export const adminBlogs = userInfo?.blogs?.filter(blog => blog.admin) ?? [];

/**
 * {string[]} adminBlogNames -  Array of blog names the user has admin permissions for
 */
export const adminBlogNames = adminBlogs.map(blog => blog.name);

export const isFollowing = async handle => {
  const blog = await getIndexedBlogs(handle);

  if (blog && ('followedBy' in blog)) return blog.followedBy;
  else {
    const { response } = await apiFetch(`/v2/blog/${userInfo.name}/followed_by?query=${handle}`);

    if (typeof blog !== 'undefined') {
      blog.followedBy = response.followedBy;
      updateData({ blogStore: blog });
    }

    return response.followedBy;
  }
};
