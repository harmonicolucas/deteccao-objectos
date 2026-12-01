function components(grid) {
  var height = grid.length;
  var width = grid[0].length;
  var seen = globalThis.emptyGrid(width, height);
  var found = [];
  for (var y = 0; y < height; y++) {
    for (var x = 0; x < width; x++) {
      if (grid[y][x] === 0 || seen[y][x]) continue;
      var color = grid[y][x];
      var stack = [[x, y]];
      seen[y][x] = 1;
      var box = { color: color, cells: 0, minX: x, maxX: x, minY: y, maxY: y };
      while (stack.length) {
        var point = stack.pop();
        var px = point[0];
        var py = point[1];
        box.cells += 1;
        if (px < box.minX) box.minX = px;
        if (px > box.maxX) box.maxX = px;
        if (py < box.minY) box.minY = py;
        if (py > box.maxY) box.maxY = py;
        var neighbours = [[px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1]];
        for (var i = 0; i < neighbours.length; i++) {
          var nx = neighbours[i][0];
          var ny = neighbours[i][1];
          if (nx < 0 || ny < 0 || ny >= height || nx >= width) continue;
          if (seen[ny][nx] || grid[ny][nx] !== color) continue;
          seen[ny][nx] = 1;
          stack.push([nx, ny]);
        }
      }
      found.push(box);
    }
  }
  return found;
}

globalThis.components = components;
if (typeof module !== "undefined") module.exports = { components: components };
