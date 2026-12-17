function fold(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9+./ -]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function pointHit(answer, point) {
  const text = ` ${fold(answer)} `;
  return (point.keys || []).some((key) => {
    const needle = fold(key);
    if (!needle) return false;
    return text.includes(` ${needle} `) || text.includes(needle);
  });
}

export function markPart(answer, part) {
  const points = (part.points || []).map((point, index) => ({
    ...point,
    index,
    auto: pointHit(answer, point),
  }));
  const suggested = points.reduce((sum, point) => sum + (point.auto ? Number(point.marks) || 0 : 0), 0);
  const max = Number(part.marks) || points.reduce((sum, point) => sum + (Number(point.marks) || 0), 0);
  return { points, suggested, max };
}

export function partScore(mark, overrides) {
  return mark.points.reduce((sum, point) => {
    const on = overrides && Object.prototype.hasOwnProperty.call(overrides, point.index) ? overrides[point.index] : point.auto;
    return sum + (on ? Number(point.marks) || 0 : 0);
  }, 0);
}
