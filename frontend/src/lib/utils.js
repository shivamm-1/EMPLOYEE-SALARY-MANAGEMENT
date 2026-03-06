export function formatData(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatData2(date) {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function formatIndianNumber(value) {
  const n = Number(value || 0);
  if (!isFinite(n)) return String(value);
  const parts = n.toFixed(2).split(".");
  let intPart = parts[0];
  const frac = parts[1];

  if (intPart.length > 3) {
    const prefix = intPart.slice(0, intPart.length - 3);
    const suffix = intPart.slice(intPart.length - 3);
    const prefixFormatted = prefix.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    intPart = prefixFormatted + "," + suffix;
  }

  return intPart + "." + frac;
}
