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
const longPressDelay = 500;

let timeoutId = null;

function preventScroll(event) {
  event.preventDefault();
  clearTimeout(timeoutId);
  timeoutId = null;
}
function onContextMenu(event) {
  event.preventDefault();
}

export const onLongPress = (elem, func, moveFunc = null, endFunc = null, cancelFunc = null) => {
  if (elem.dataset.longpressEvent) return;

  elem.dataset.longpressEvent = true;

  function onTouchStart(event) {
    timeoutId = setTimeout(() => {
      timeoutId = null;
      func(event);
    }, longPressDelay);
  }
  function onTouchEnd(event) {
    endFunc && endFunc(event);
    if (timeoutId !== null) event.target.closest('button').click();
    preventScroll(event);
  }
  function onTouchMove(event) {
    moveFunc && moveFunc(event);
    preventScroll(event);
  }

  elem.addEventListener('touchstart', onTouchStart);
  elem.addEventListener('contextmenu', onContextMenu);
  elem.addEventListener('touchend', onTouchEnd);
  elem.addEventListener('touchmove', onTouchMove, { passive: false });
  cancelFunc && elem.addEventListener('touchcancel', cancelFunc);

  return () => {
    elem.dataset.longpressEvent = '';
    elem.removeEventListener('touchstart', onTouchStart);
    elem.removeEventListener('contextmenu', onContextMenu);
    elem.removeEventListener('touchend', onTouchEnd);
    elem.removeEventListener('touchmove', onTouchMove, { passive: false });
    elem.removeEventListener('touchcancel', cancelFunc);
  };
};
