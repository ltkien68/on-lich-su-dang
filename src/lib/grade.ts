// Chấm một gạch nhỏ: không cần đúng từng chữ, chỉ cần đủ ý.
// Từ cứng (số, tên riêng, tiêu đề trước dấu hai chấm) bắt buộc có; từ mềm cần >= 50%; các từ phải nằm gần nhau.
const STOP = new Set("là của và các những một được có cho với trong thì đã bị ở từ để khi này đó như cùng do tại về ra vào lên đến sang bởi nên mà cũng đều rất".split(" "))
const norm = (s: string) => s.toLowerCase().normalize("NFC")
const words = (s: string) => norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean)

export type Seg = { s: string; miss?: boolean }

export function gradeLeaf(answer: string, leaf: string) {
  const parts = leaf.split(/([\p{L}\p{N}]+)/u) // chẵn: ký tự nối, lẻ: từ
  const wordParts = parts.filter((_, i) => i % 2 === 1)
  const colon = parts.findIndex((p, i) => i % 2 === 0 && p.includes(":"))
  const labelWords = colon < 0 ? 0 : colon / 2 // số từ đứng trước dấu ":"
  const hard = new Set<string>()
  const soft = new Set<string>()
  wordParts.forEach((w, i) => {
    const t = norm(w)
    if (STOP.has(t)) return
    const isHard = /\d/.test(w) || i < labelWords || (i > 0 && w[0] !== w[0].toLowerCase())
    ;(isHard ? hard : soft).add(t)
  })
  const keys = new Set([...hard, ...soft])
  const text = words(answer).filter((w) => !STOP.has(w))
  const win = Math.max(keys.size * 2, 6)
  let best = new Set<string>()
  for (let i = 0; i < text.length; i++) {
    const got = new Set(text.slice(i, i + win).filter((w) => keys.has(w)))
    if (got.size > best.size) best = got
  }
  const softHit = [...soft].filter((w) => best.has(w)).length
  const pass =
    keys.size > 0 &&
    [...hard].every((w) => best.has(w)) &&
    (soft.size === 0 || softHit / soft.size >= 0.5)
  const segs: Seg[] = parts.map((s, i) => {
    const t = norm(s)
    return i % 2 === 1 && keys.has(t) && !best.has(t) ? { s, miss: true } : { s }
  })
  return { pass, segs }
}
