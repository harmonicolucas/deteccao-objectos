var COLORS = ["#1f3d34", "#8a3b2c", "#1d4e89", "#a16207"];
var canvas = document.getElementById("stage");
var ctx = canvas.getContext("2d");
var scale = 10;

function scene() {
  var grid = emptyGrid(canvas.width / scale, canvas.height / scale);
  paintRect(grid, 3, 3, 8, 8, 1);
  paintRect(grid, 16, 4, 14, 6, 2);
  paintCircle(grid, 34, 18, 7, 3);
  paintRect(grid, 6, 20, 9, 8, 4);
  return grid;
}

function draw(grid) {
  ctx.fillStyle = "#fffcf8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (var y = 0; y < grid.length; y++) {
    for (var x = 0; x < grid[0].length; x++) {
      if (!grid[y][x]) continue;
      ctx.fillStyle = COLORS[grid[y][x] - 1];
      ctx.fillRect(x * scale, y * scale, scale - 1, scale - 1);
    }
  }
  var found = detect(grid);
  var counts = contarRotulos(found);
  var list = document.getElementById("result");
  list.textContent = "";
  found.forEach(function (item, index) {
    var li = document.createElement("li");
    li.textContent = "Objecto " + (index + 1) + ": " + item.label + " (" + item.cells + " celulas)";
    list.appendChild(li);
  });
  var summary = document.createElement("li");
  summary.textContent = "Resumo: " + Object.keys(counts).map(function (key) {
    return counts[key] + " " + key;
  }).join(", ");
  list.appendChild(summary);
}

document.getElementById("again").addEventListener("click", function () {
  draw(scene());
});
draw(scene());
