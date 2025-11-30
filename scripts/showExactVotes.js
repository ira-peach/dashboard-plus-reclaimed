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
import { mutationManager } from './utility/mutations.js';
import { percentageNumber } from './utility/reactProps.js';
import { s, style } from './utility/style.js';

const customClass = 'dbplus-exactVotes';
const pollSelector = `${s('pollBlock')}:not(.${customClass})`;
const styleElement = style(`
  ${s('pollAnswerPercentage')} {
    position: relative; bottom: 4px;
  }
  ${s('results')} { overflow: hidden; }
  .dbplus-answerVoteCount {
    position: absolute;
    bottom: -2px;
    right: 16px;
    font-size: 12px;
  }
`);

const detailPolls = async polls => {
  for (const poll of polls) {
    const answers = Array.from(poll.querySelectorAll(`:scope ${s('pollAnswer results')}`));
    const totalCount = Number(poll.querySelector(s('pollSummary')).innerText.replace(/,/g, '').replace(/\s/g, '').match(/\d+/)[0]);
    if (answers.length) {
      await Promise.all(answers.map(async answer => {
        const { percentage } = await percentageNumber(answer);
        $(answer).append($(`<span class="dbplus-answerVoteCount">(${Math.round(totalCount * percentage / 100)})</span>`));
      }));
    }
    poll.classList.add(customClass);
  }
};

export const main = async () => {
  document.body.append(styleElement);
  mutationManager.startUnstable(pollSelector, detailPolls);
};

export const clean = async () => {
  mutationManager.stop(detailPolls);
  $(`.${customClass}`).removeClass(customClass);
  $('.dbplus-answerVoteCount').remove();
  styleElement.remove();
};
