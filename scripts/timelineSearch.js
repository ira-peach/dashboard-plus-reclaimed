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
import { timelineObject } from './utility/reactProps.js';
import { noact } from './utility/noact.js';
import { svgIcon } from './utility/dashboardElements.js';
import { debounce } from './utility/jsTools.js';

const filters = {
  name: /"name":"([\w\d]*)"/g,
  blogName: /"blogName":"([\w\d]*)"/g,
  rebloggedRootName: /"rebloggedRootName":"([\w\d]*)"/g,
  rebloggedFromName: /"blogName":"([\w\d]*)"/g,
  summary: /"summary":"([^"]*)"/g,
  text: /"text":"([^"]*)"/g,
  tags: /"tags":\[((?:"(?:[^"]*)",?)*)\]/g,
  artist: /"artist":"([^"]*)"/g,
  album: /"album":"([^"]*)"/g,
  audioTitle: /url:"[^"]*","title":"([^"]*)"/g,
  sitename: /"sitename":"([^"]*)"/g,
  linkTitle: /sitename:"[^"]*","title":"([^"]*)"/g,
  description: /"description":"([^"]*)"/g
};

const hiddenAttribute = 'data-timeline-id-search-hidden';
const postSelector = `[tabindex="-1"][data-id] article:not([${hiddenAttribute}])`;
const targetSelector = '[data-timeline-id]:not(:has(.dbplus-timelineSearchContainer))';
const inputId = 'dbplus-timelineSearchTextarea';

const matchesToString = arr => arr.map(x => x[1]).join('');
const queryFilter = posts => {
  const query = document.getElementById(inputId).value.replace('"', '\'').toLowerCase();
  posts.forEach(async post => { // async forEach is okay here because queryFilter is synchronous
    let filterString = post.__timelineSearchFilter;

    if (typeof post.__timelineSearchFilter === 'undefined') {
      const str = JSON.stringify(await timelineObject(post))
        .replace(/\\"/g, '\'').replace(/"descriptionNpf":\[({"type":"text","text":"([^"]*)"},?)*\],/g, '');

      for (const key in filters) {
        filterString += matchesToString([...str.matchAll(filters[key])]);
      }
      filterString = filterString.toLowerCase();
      post.__timelineSearchFilter = filterString;
    }
    if (!filterString.includes(query)) post.setAttribute(hiddenAttribute, '');
    else post.removeAttribute(hiddenAttribute);
  });
};
function onInput({ target }) {
  postFunction.stop(queryFilter);
  if ($(`[${hiddenAttribute}]`).length) queryFilter(document.querySelectorAll(`[${hiddenAttribute}]`));
  if (target.value) postFunction.start(queryFilter, postSelector);
}
const search = noact({
  className: 'dbplus-timelineSearchContainer',
  children: [
    {
      className: 'dbplus-timelineSearchIcon',
      children: svgIcon('search', 18, 18, '', 'rgba(var(--white-on-dark),.65)')
    },
    {
      tag: 'input',
      type: 'text',
      id: inputId,
      placeholder: 'Search the timeline',
      value: '',
      oninput: debounce(onInput)
    }
  ]
});
const renderSearch = element => element[0].prepend(search);

export const main = async () => mutationManager.start(targetSelector, renderSearch);

export const clean = async () => {
  mutationManager.stop(renderSearch);
  $('.dbplus-timelineSearchContainer').remove();
  $(`[${hiddenAttribute}]`).removeAttr(hiddenAttribute);
  postFunction.stop(queryFilter);
};
