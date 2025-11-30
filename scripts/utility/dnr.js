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
let connectionPort;
let connected = false

const postData = data => {
  if (!connected) {
    connectionPort = browser.runtime.connect({ name: "dnrPort" });
    connected = true;

    connectionPort.onDisconnect.addListener(() => connected = false)
  }
  connectionPort.postMessage({ action: 'dynamicDnr', data });
};

const encodeId = str => {
  let num = 0
  for (const char of str) num += char.charCodeAt(0);
  return num;
};

export const declarativeNetRequest = Object.freeze({
  /**
   * Creates a DNR rule with a unique id
   * @param {string} uniqueIdentifier - Feature name or other unique identifying string
   * @param {string} regexFilter - declarativeNetRequest regexFilter string
   * @param {object} action - declarativeNetRequest action object
   * @returns declarativeNetRequest rule
   */
  newRule: (uniqueIdentifier, regexFilter, action) => {
    return {
      id: encodeId(uniqueIdentifier),
      priority: 6,
      condition: {
        regexFilter,
        requestDomains: ['tumblr.com'],
        resourceTypes: ['xmlhttprequest']
      },
      action
    };
  },

  /**
   * Updates the extension's dynamic declarativeNetRequest rules
   * @param {Array} newRules - Array of declarativeNetRequest rules created with the declarativeNetRequest.registerRule() method
   */
  updateDynamicRules: (newRules = []) => {
    postData({ removeRuleIds: newRules.map(rule => rule.id), newRules });
  },

  /**
   * Removes DNR rules created with the given unique identifiers
   * @param {string[]} uniqueIdentifiers - Array of unique identifiers used to construct existing declarativeNetRequest rules
   */
  clearDynamicRules: (uniqueIdentifiers = []) => {
    postData({ removeRuleIds: uniqueIdentifiers.map(id => encodeId(id)) });
  }
});
