// Five columns per glyph, seven dots high. Keeping the grid in the point buffer
// makes the letters break apart and reassemble just like the rest of the scan.
const glyphs: Record<string, number[]> = {
  A: [126, 9, 9, 9, 126],
  B: [127, 73, 73, 73, 54],
  C: [62, 65, 65, 65, 34],
  D: [127, 65, 65, 65, 62],
  E: [127, 73, 73, 73, 65],
  F: [127, 9, 9, 9, 1],
  I: [65, 65, 127, 65, 65],
  L: [127, 64, 64, 64, 64],
  M: [127, 2, 12, 2, 127],
  N: [127, 4, 8, 16, 127],
  P: [127, 9, 9, 9, 6],
  Q: [62, 65, 81, 33, 94],
  R: [127, 9, 25, 41, 70],
  S: [38, 73, 73, 73, 50],
  T: [1, 1, 127, 1, 1],
  U: [63, 64, 64, 64, 63],
  X: [99, 20, 8, 20, 99],
  '0': [62, 65, 65, 65, 62],
  '1': [0, 66, 127, 64, 0],
  '3': [34, 65, 73, 73, 54],
  ':': [0, 0, 54, 0, 0],
}

export function signals() {
  const dots: number[] = []
  const ranges: [number, number][] = []
  let start = 0
  function finish() {
    ranges.push([start, dots.length / 5 - start])
    start = dots.length / 5
  }
  function dot(x: number, y: number, delay: number, brightness = 1) {
    dots.push(x, y, delay, brightness, 10)
  }
  function text(s: string, left: number, top: number, delay: number) {
    Array.from(s).forEach((letter, index) => {
      glyphs[letter]?.forEach((column, x) => {
        for (let y = 0; y < 7; y++) {
          if (column & (1 << y)) dot(left + index * 6 + x, top - y, delay + index * 0.018)
        }
      })
    })
  }

  // Three messages emerge from the phone, in the order of the summary.
  for (const [i, line] of ['SUN 13:00', 'DESSERT', 'BREAD'].entries()) {
    const y = 15 - 12 * i
    text(line, -22, y, i * 0.17)
    for (let a = 0; a < 6.28; a += 0.5)
      dot(-28 + 1.8 * Math.sin(a), y - 3 + 1.8 * Math.cos(a), i * 0.17, 0.73)
  }
  finish()
  // Two matches on the laptop display.
  for (const [i, skill] of ['FASTAPI', 'SQL'].entries()) {
    const y = i === 0 ? 9 : -9
    text(skill, -20, y + 3, i * 0.23)
    for (let x = -25; x <= 25; x++) {
      dot(x, y + 7, i * 0.23, 0.56)
      dot(x, y - 7, i * 0.23, 0.56)
    }
    for (let j = -6; j <= 6; j++) {
      dot(-26, y + j, i * 0.23, 0.56)
      dot(26, y + j, i * 0.23, 0.56)
    }
  }
  finish()
  // A learning path, rising from the books.
  for (const [i, step] of ['BASICS', 'PRACTICE', 'EXAM'].entries()) {
    const y = 12 * i - 12
    text(step, -19, y + 3, i * 0.22)
    for (let a = 0; a < 6.28; a += 0.45) dot(-25 + 2 * Math.sin(a), y + 2 * Math.cos(a), i * 0.22, 0.9)
    if (i < 2) for (let j = 3; j <= 9; j++) dot(-25, y + j, i * 0.22, 0.55)
  }
  finish()
  // A packet travelling between the question and the active object.
  for (let i = 0; i < 180; i++) dots.push(i / 180, Math.sin(i * 41.1), Math.cos(i * 17.3), 1 - i / 180, 11)
  finish()
  return { data: new Float32Array(dots), ranges }
}
