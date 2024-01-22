var lib = require("./detect.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

var grid = lib.emptyGrid(48, 36);
lib.paintRect(grid, 2, 2, 10, 10, 1);
lib.paintRect(grid, 2, 20, 18, 6, 2);
lib.paintCircle(grid, 34, 12, 8, 3);
var found = lib.detect(grid);
var labels = {};
found.forEach(function (item) { labels[item.label] = (labels[item.label] || 0) + 1; });
assert(found.length === 3, "count " + found.length);
assert(labels.quadrado === 1, "square");
assert(labels.rectangulo === 1, "rect");
assert(labels.circulo === 1, "circle");

if (!process.exitCode) console.log("deteccao ok");
