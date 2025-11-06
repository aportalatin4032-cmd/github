let board = '';

for (let row = 0; row < 8; row++) {
  let line = '';
  for (let col = 0; col < 8; col++) {
    // Alternate between '#' and ' ' depending on the sum of row and col
    line += (row + col) % 2 === 0 ? ' ' : '#';
  }
  board += line + '\n';
}