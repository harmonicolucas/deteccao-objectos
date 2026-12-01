require("../src/grelha/malha.js");
require("../src/visao/pintura.js");
require("../src/visao/componentes.js");
require("../src/visao/classificador.js");
var detector = require("../src/visao/detector.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

var grid = globalThis.emptyGrid(48, 36);
globalThis.paintRect(grid, 2, 2, 10, 10, 1);
globalThis.paintRect(grid, 2, 20, 18, 6, 2);
globalThis.paintCircle(grid, 34, 12, 8, 3);
var found = detector.detect(grid);
var labels = globalThis.contarRotulos(found);
assert(found.length === 3, "count " + found.length);
assert(labels.quadrado === 1, "square");
assert(labels.rectangulo === 1, "rect");
assert(labels.circulo === 1, "circle");

if (!process.exitCode) console.log("deteccao ok");
