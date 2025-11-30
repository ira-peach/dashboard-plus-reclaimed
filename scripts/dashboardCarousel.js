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
const styles = {
  caughtUp: `
    [data-cell-id*='timelineObject:title']:has(+ [data-cell-id*='watermark_carousel']) ${s('titleArea')} {
      position: relative;
      text-indent: -9999px;
    }
    [data-cell-id*='timelineObject:title']:has(+ [data-cell-id*='watermark_carousel']) ${s('titleArea')}:before {
      position: absolute;
      top: 0;
      left: 0;
      content: "Caught up!";
      text-indent: 0;
    }
    [data-cell-id*='watermark_carousel'] > ${s('listTimelineObject')} { display: none; }
  `,
  divider: `
    [data-cell-id*='timelineObject:title']:has(+ [data-cell-id*='watermark_carousel']) ${s('listTimelineObject')} { display: none; }
    [data-cell-id*='watermark_carousel'] > ${s('listTimelineObject')} {
      height: 0px;
      overflow-y: hidden;
      border: 4px solid rgb(var(--white));
      border-radius: 3px;
    }
  `,
  hide: `
    [data-cell-id*='timelineObject:title']:has(+ [data-cell-id*='watermark_carousel']) ${s('listTimelineObject')} { display: none; }
    [data-cell-id*='watermark_carousel'] > ${s('listTimelineObject')} { display: none; }
  `
};

export const main = async () => {
  const { displayStyle } = await getOptions('dashboardCarousel');
  if (displayStyle === 'show') styleElement.remove();
  else {
    styleElement.innerText = styles[displayStyle];
    document.body.append(styleElement);
  }
};

export const clean = async () => styleElement.remove();
