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
import { noact } from './utility/noact.js';

const customClass = 'dbplus-votelessResults';
const pollSelector = `${s('pollBlock')}:not(.${customClass})`;
const styleElement = style(`
  button${s('pollAnswer')} { overflow: clip; }
  .dbplus-percentageBar {
    position: absolute;
    content: "";
    height: 100%;
    top: 0;
    left: 0;
    background-color: var(--accent);
    opacity: 0.2;
    border-radius: 18px;
  }
`);

const showVotes = async polls => {
  for (const poll of polls) {
    const votes = Array.from(poll.querySelectorAll(`:scope button${s('vote')}`));
    await Promise.all(votes.map(async vote => {
      const { percentage } = await percentageNumber(vote);
      const percentageBar = noact({
        className: 'dbplus-percentageBar',
        style: `width: ${percentage}%;`
      })
      vote.prepend(percentageBar);
    }));
    poll.classList.add(customClass);
  }
};

export const main = async () => {
  document.body.append(styleElement);
  mutationManager.startUnstable(pollSelector, showVotes);
}

export const clean = async () => {
  mutationManager.stop(showVotes);
  $(`.${customClass}`).removeClass(customClass);
  $('.dbplus-percentageBar').remove();
  styleElement.remove();
}
