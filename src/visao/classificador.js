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

function contarRotulos(items) {
  var counts = {};
  for (var i = 0; i < items.length; i++) {
    var label = items[i].label;
    counts[label] = (counts[label] || 0) + 1;
  }
  return counts;
}

globalThis.classifyBox = classifyBox;
globalThis.contarRotulos = contarRotulos;
if (typeof module !== "undefined") module.exports = { classifyBox: classifyBox, contarRotulos: contarRotulos };
