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
/**
 * @param {object} block - NPF text block
 * @returns {string} The formatted contents of the text block as an HTML string
 */
export const formatTextBlock = block => {
  if (block.type !== 'text') return;
  if ('formatting' in block === false) return block.text;

  const textArray = [...block.text];
  const formattedArray = [];
  const formatKey = {
    bold: 'b',
    italic: 'i',
    strikethrough: 's',
    small: 'small',
    color: 'span'
  };
  block.formatting.forEach(formatting => {
    const type = formatting.type;
    const format = formatKey[type] || 'a';
    switch (type) {
      case "link":
        formatting.startTag = `<a target="_blank" rel="noopener" href="${formatting.url}">`
        break;
      case "mention":
        formatting.startTag = `<a target="_blank" rel="noopener" href="${formatting.blog.url}">`
        break;
      case "color":
        formatting.startTag = `<span style="color: ${formatting.hex};">`;
        break;
      default: 
        formatting.startTag = `<${format}>`;
    }
    formatting.endTag = `</${format}>`;
  });
  textArray.forEach((char, index) => {
    block.formatting.forEach(formatting => {
      if (formatting.end === index || (index === (textArray.length - 1) && formatting.end === textArray.length)) {
        formattedArray.push(formatting.endTag);
      } else if (formatting.start === index) {
        formattedArray.push(formatting.startTag);
      }
    });
    formattedArray.push(char);
  });

  return formattedArray.join('');
};
