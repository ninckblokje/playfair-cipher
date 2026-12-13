function normalize(text) {
  return text.replace(/[^a-zA-Z]/g, '').toUpperCase().replace(/J/g, 'I');
}

function makeSquare(key) {
  return [...new Set(key + 'ABCDEFGHIKLMNOPQRSTUVWXYZ')].join('');
}

function preparePlaintext(text) {
  let prepared = '';
  for (let i = 0; i < text.length;) {
    const first = text[i++];
    let second = text[i];
    if (!second || first === second) {
      second = first === 'X' ? 'Q' : 'X';
    } else {
      i++;
    }
    prepared += first + second;
  }
  return prepared;
}

function transform(text, square, direction) {
  let output = '';
  for (let i = 0; i < text.length; i += 2) {
    const first = square.indexOf(text[i]);
    const second = square.indexOf(text[i + 1]);
    let row1 = Math.floor(first / 5), col1 = first % 5;
    let row2 = Math.floor(second / 5), col2 = second % 5;
    if (row1 === row2) {
      col1 = (col1 + direction + 5) % 5;
      col2 = (col2 + direction + 5) % 5;
    } else if (col1 === col2) {
      row1 = (row1 + direction + 5) % 5;
      row2 = (row2 + direction + 5) % 5;
    } else {
      [col1, col2] = [col2, col1];
    }
    output += square[row1 * 5 + col1] + square[row2 * 5 + col2];
  }
  return output;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { normalize, makeSquare, preparePlaintext, transform };
}
