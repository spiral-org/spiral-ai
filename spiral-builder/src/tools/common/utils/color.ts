export function colorIntToHex(color: number): string {
  return "#" + color.toString(16).padStart(6, "0");
}

export function hexToColorInt(hex: string): number {
  return parseInt(hex.replace("#", ""), 16);
}
