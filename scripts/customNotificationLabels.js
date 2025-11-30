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
import { s } from './utility/style.js';
import { mutationManager } from './utility/mutations.js';
import { apiFetch } from './utility/tumblr.js';
import { notificationObject } from './utility/reactProps.js';
import { notificationSelector } from './utility/document.js';
import { svgIconString } from './utility/dashboardElements.js';

let labelFollowers, labelBots;

const untitledStrings = [
  'Untitled', // en
  'Sans titre', // fr
  'Intitulado', // es
  'Ohne titel', // de
  'Senza titolo', // it
  '無題', // jp
  'Başlıksız', // tr
  'Без названия', // ru
  'Bez tytułu', // pl
  'Sem título', // pt
  'Ongetiteld', // nl
  '무제', // ko
  '无标题', // zh
  'Tanpa judul', // id
  'शीर्षकहीन' // hi
];
const followingYouLabel = () => $(`
  <div class="dbplus-customLabelContainer dbplus-followingYou">
    Following You
    ${svgIconString('profile-checkmark', 12, 12, 'dbplus-customLabelIcon', 'rgb(var(--blue))')}
    <span class="dbplus-customLabelInfo dbplus-followingYou">
      This blog is following you. This feature is added by Dashboard Plus.
    </span>
  </div>
`);
const potentialBotLabel = () => $(`
  <div class="dbplus-customLabelContainer dbplus-potentialBot">
    Potential Bot
    ${svgIconString('warning-circle', 12, 12, 'dbplus-customLabelIcon', 'rgb(var(--red))')}
    <span class="dbplus-customLabelInfo dbplus-potentialBot">
     This blog may be a bot; block at your own discretion. This feature is added by Dashboard Plus.
    </span>
  </div>
`);

const customizeNotifications = async notifications => notifications.forEach(notification => {
  notificationObject(notification).then(obj => {
    if (!obj) return;
    const { followingYou, mutuals, type, fromTumblelogUuid } = obj
    if (labelFollowers && followingYou && !mutuals && !notification.querySelector('.dbplus-customLabelContainer')) {
      $(notification).find(`:is(${s('tumblelogName')},${s('npfTitleMention')})`).append(followingYouLabel());
    }
    if (labelBots && type === 'follower') {
      apiFetch(`/v2/blog/${fromTumblelogUuid}/info`).then(response => {
        const { title, name, posts, likes } = response.response.blog || {};
        if ((posts === 0 && untitledStrings.includes(title))
          || (likes === 0 && untitledStrings.includes(title))
          || (name === title && posts === 1)) {
          $(notification).find('.dbplus-customLabelContainer').remove();
          $(notification).css({ backgroundColor: 'rgba(255,37,47,.15)' });
          $(notification).find(s('tumblelogName')).append(potentialBotLabel());
        }
      });
    }
  });
});

export const main = async () => {
  ({ labelFollowers, labelBots } = await getOptions('customNotificationLabels'));

  if (!labelFollowers && !labelBots) return;

  mutationManager.start(notificationSelector, customizeNotifications);
};

export const clean = async () => {
  mutationManager.stop(customizeNotifications);

  $('.dbplus-followingYou, .dbplus-potentialBot').remove();
};
