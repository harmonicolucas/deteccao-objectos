function detect(grid) {
  return globalThis.components(grid).map(function (box) {
    return {
      color: box.color,
      label: globalThis.classifyBox(box),
      cells: box.cells,
      minX: box.minX,
      minY: box.minY,
      maxX: box.maxX,
      maxY: box.maxY
    };
  });
}

globalThis.detect = detect;
if (typeof module !== "undefined") module.exports = { detect: detect };
