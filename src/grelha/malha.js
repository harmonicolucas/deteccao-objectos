function emptyGrid(width, height) {
  var grid = [];
  for (var y = 0; y < height; y++) {
    var row = [];
    for (var x = 0; x < width; x++) row.push(0);
    grid.push(row);
  }
  return grid;
}

globalThis.emptyGrid = emptyGrid;
if (typeof module !== "undefined") module.exports = { emptyGrid: emptyGrid };
