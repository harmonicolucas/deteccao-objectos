function emptyGrid(width, height, fill) {
  var grid = [];
  for (var y = 0; y < height; y++) {
    var row = [];
    for (var x = 0; x < width; x++) row.push(fill || 0);
    grid.push(row);
  }
  return grid;
}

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

function components(grid) {
  var height = grid.length;
  var width = grid[0].length;
  var seen = emptyGrid(width, height);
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

function classifyBox(box) {
  var width = box.maxX - box.minX + 1;
  var height = box.maxY - box.minY + 1;
  var fill = box.cells / (width * height);
  var aspect = width / height;
  var square = aspect > 0.8 && aspect < 1.25;
  if (fill >= 0.9 && square) return "quadrado";
  if (fill >= 0.9) return "rectangulo";
  if (fill >= 0.55 && square) return "circulo";
  return "outro";
}

function detect(grid) {
  return components(grid).map(function (box) {
    return {
      color: box.color,
      label: classifyBox(box),
      cells: box.cells,
      minX: box.minX,
      minY: box.minY,
      maxX: box.maxX,
      maxY: box.maxY
    };
  });
}

if (typeof module !== "undefined") {
  module.exports = {
    emptyGrid: emptyGrid,
    paintRect: paintRect,
    paintCircle: paintCircle,
    detect: detect
  };
}
