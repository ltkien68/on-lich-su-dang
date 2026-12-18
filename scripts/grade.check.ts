// Chạy: node scripts/grade.check.ts
import assert from "node:assert/strict"
import { gradeLeaf } from "../src/lib/grade.ts"

const mine = "Pháp xâm lược (1858), khai thác thuộc địa lớn, từ phong kiến độc lập thành nửa phong kiến, biến đổi sâu sắc kinh tế - xã hội"
for (const leaf of [
  "1858: Pháp nổ súng xâm lược",
  "Khai thác thuộc địa quy mô lớn",
  "Từ phong kiến độc lập thành thuộc địa nửa phong kiến",
  "Biến đổi sâu sắc cơ cấu kinh tế - xã hội",
]) assert.ok(gradeLeaf(mine, leaf).pass, "phải đạt: " + leaf)

// thiếu năm 1858 (từ cứng) thì không đạt
assert.ok(!gradeLeaf("Pháp nổ súng xâm lược nước ta", "1858: Pháp nổ súng xâm lược").pass)
// từ rải rác ở nhiều nơi không được tính
const far = "Mâu thuẫn dân tộc là chủ yếu. " + "Rất nhiều điều khác nữa. ".repeat(20) + "Nông dân bị bóc lột."
assert.ok(!gradeLeaf(far, "Mâu thuẫn giai cấp: nông dân với địa chủ phong kiến").pass)
// tiêu đề trước ":" là bắt buộc, từ lẻ tẻ ở gần không đủ
assert.ok(!gradeLeaf("Nông dân bị bóc lột nặng nề, phong kiến địa chủ cũng vậy.", "Mâu thuẫn giai cấp: nông dân với địa chủ phong kiến").pass)
assert.ok(gradeLeaf("Mâu thuẫn giai cấp giữa nông dân với địa chủ phong kiến", "Mâu thuẫn giai cấp: nông dân với địa chủ phong kiến").pass)
// chữ thiếu được đánh dấu
assert.ok(gradeLeaf(mine, "Khai thác thuộc địa quy mô lớn").segs.some((x) => x.miss && x.s === "quy"))
console.log("grade ok")
