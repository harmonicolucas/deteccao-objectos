function paintRect(grid, x0, y0, width, height, color) {
  for (var y = y0; y < y0 + height; y++) {
    for (var x = x0; x < x0 + width; x++) {
      if (y >= 0 && x >= 0 && y < grid.length && x < grid[0].length) grid[y][x] = color;
    }
  }
}

function paintCircle(grid, cx, cy, radius, color) {
  var limit = radius * radius;
  for (var y = cy - radius; y <= cy + radius; y++) {
    for (var x = cx - radius; x <= cx + radius; x++) {
      var dx = x - cx;
      var dy = y - cy;
      if (dx * dx + dy * dy <= limit && y >= 0 && x >= 0 && y < grid.length && x < grid[0].length) {
        grid[y][x] = color;
      }
    }
  }
}

globalThis.paintRect = paintRect;
globalThis.paintCircle = paintCircle;
if (typeof module !== "undefined") module.exports = { paintRect: paintRect, paintCircle: paintCircle };
