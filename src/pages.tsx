import { useMemo, useRef, useState } from "react"
import { Check, CheckCheck, Eye, EyeOff, Timer } from "lucide-react"
import { DATA } from "@/data"
import answers from "@/answers.json"
import { fmt, useLS } from "@/lib/store"
import { gradeLeaf, type Seg } from "@/lib/grade"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type Idea = { t: string; p: number; kw: string[]; min?: number; d: string[] }
type Ev = { n: number; date: string; short: string; title: string; ctx: string; ideas: Idea[] }
type Block = { t: "h" | "p" | "b"; x: string }
const E: Ev[] = DATA.events
const K: { label: string; text: string }[] = DATA.keys
const A = answers as { n: number; q: string; blocks: Block[] }[]
const pts = (e: Ev) => e.ideas.reduce((s, x) => s + x.p, 0)

const Head = ({ t, l }: { t: string; l: string }) => (
  <div className="mb-8">
    <h1 className="text-3xl font-semibold leading-tight text-bone sm:text-4xl">{t}</h1>
    <p className="mt-2 max-w-[60ch] text-fog">{l}</p>
  </div>
)

function Answer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex max-w-[72ch] flex-col gap-2 pb-4 text-[15px] leading-7 text-bone/90">
      {blocks.map((b, i) =>
        b.t === "h" ? <h4 key={i} className="mt-4 font-semibold text-wisp">{b.x}</h4>
        : b.t === "b" ? <p key={i} className="border-l-2 border-tide pl-4">{b.x}</p>
        : <p key={i}>{b.x}</p>
      )}
    </div>
  )
}

export function Overview() {
  const [read, setRead] = useLS<Record<number, boolean>>("read", {})
  const done = E.filter((e) => read[e.n]).length
  return (
    <>
      <Head t="Tổng quan đề cương" l="Đọc lướt một lượt để biết mình sẽ học gì. Bấm vào từng câu để xem đáp án đầy đủ." />
      <div className="mb-6 flex items-center gap-4">
        <Progress value={(done / E.length) * 100} className="flex-1" />
        <span className="text-sm text-fog">{done} / {E.length} câu đã đọc</span>
      </div>
      <Accordion multiple className="flex flex-col gap-3">
        {E.map((e) => (
          <AccordionItem key={e.n} value={String(e.n)} className="rounded-xl border border-tide bg-abyss px-4 data-open:border-wisp/40">
            <AccordionTrigger className="items-center gap-3 py-4 hover:no-underline">
              <div className="flex flex-1 items-center gap-3">
                {read[e.n] ? <CheckCheck className="size-4 shrink-0 text-wisp" /> : <span className="size-4 shrink-0" />}
                <Badge variant="secondary">Câu {e.n}</Badge>
                <span className="flex-1 text-sm font-medium text-bone">{e.title}</span>
                <span className="hidden text-xs text-fog sm:block">{e.ideas.length} ý · {fmt(pts(e))} điểm</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <Answer blocks={A[e.n - 1].blocks} />
              <label className="mb-2 flex w-fit cursor-pointer items-center gap-2 text-sm text-fog">
                <Checkbox checked={!!read[e.n]} onCheckedChange={(c) => setRead({ ...read, [e.n]: !!c })} />
                Đánh dấu đã đọc
              </label>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="mt-6 text-sm text-fog">{K.length} đoạn bắt buộc học thuộc từng chữ ở trang Học thuộc.</p>
    </>
  )
}

export function Timeline() {
  return (
    <>
      <Head t="Timeline xương cá" l="Mọi sự kiện trên một trục thời gian. Kéo ngang để xem hết." />
      <div className="relative -mx-4 flex h-[440px] overflow-x-auto px-4">
        <div className="absolute inset-x-4 top-1/2 h-0.5 min-w-[calc(12*224px)] bg-bone" />
        {E.map((e, i) => (
          <div key={e.n} className="relative w-56 flex-none">
            <Card className={cn("rise absolute inset-x-3 gap-1 py-3", i % 2 ? "top-[calc(50%+24px)]" : "bottom-[calc(50%+24px)]")} style={{ animationDelay: `${i * 60}ms` }}>
              <CardContent className="flex flex-col gap-1 px-4">
                <b className="text-xs font-medium tabular-nums text-wisp">{e.date}</b>
                <span className="text-sm leading-snug">Câu {e.n}. {e.short}</span>
              </CardContent>
              <span className={cn("absolute left-6 h-6 w-0.5 bg-lantern", i % 2 ? "bottom-full" : "top-full")} />
            </Card>
          </div>
        ))}
      </div>
    </>
  )
}

export function Context() {
  const [notes, setNotes] = useLS<Record<number, string>>("notes", {})
  return (
    <>
      <Head t="Bối cảnh" l="Hiểu hồi đó chuyện gì xảy ra thì nhớ dễ hơn. Ghi thêm điều bạn tìm được bên ngoài đề cương." />
      <div className="flex flex-col gap-4">
        {E.map((e) => (
          <Card key={e.n}>
            <CardContent className="flex flex-col gap-3">
              <span className="text-xs text-fog">Câu {e.n} · {e.date}</span>
              <h2 className="text-lg font-medium">{e.title}</h2>
              <p className="text-bone/90">{e.ctx}</p>
              <Textarea placeholder="Ghi chú của bạn" className="min-h-24" value={notes[e.n] ?? ""} onChange={(ev) => setNotes({ ...notes, [e.n]: ev.target.value })} />
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}

export function MindMap() {
  return (
    <>
      <Head t="Sơ đồ tư duy" l="Mỗi nhánh lớn là một ý của barem. Đếm nhánh để biết cần viết bao nhiêu ý." />
      <div className="flex flex-col gap-4">
        {E.map((e) => (
          <Card key={e.n}>
            <CardContent className="flex flex-col gap-4">
              <span className="text-xs text-fog">Câu {e.n} · {e.ideas.length} ý · {fmt(pts(e))} điểm</span>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="max-w-52 flex-none rounded-xl bg-bone p-4 font-medium leading-snug text-ink">{e.short}</div>
                <ul className="flex flex-col border-l-2 border-bone sm:ml-4">
                  {e.ideas.map((x, j) => (
                    <li key={j} className="rise relative py-2 pl-6 before:absolute before:left-0 before:top-[22px] before:h-0.5 before:w-4 before:bg-bone" style={{ animationDelay: `${j * 60}ms` }}>
                      <b className="font-medium">{x.t}</b> <span className="text-xs text-fog">{fmt(x.p)} đ</span>
                      <ul className="mt-1 list-disc pl-5 text-sm text-fog">{x.d.map((l, k) => <li key={k}>{l}</li>)}</ul>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}

const round2 = (n: number) => Math.round(n * 100) / 100

export function Writing() {
  const [sel, setSel] = useState("1")
  const [drafts, setDrafts] = useLS<Record<string, string>>("draft", {})
  const [graded, setGraded] = useState<boolean[][] | null>(null)
  const [segs, setSegs] = useState<Seg[][][]>([])
  const [secs, setSecs] = useState(0)
  const timer = useRef<number | undefined>(undefined)
  const ev = E[+sel - 1]
  const text = drafts[sel] ?? ""
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const items = useMemo(() => E.map((e) => ({ value: String(e.n), label: `Câu ${e.n} · ${e.short}` })), [])
  const score = graded ? ev.ideas.reduce((s, x, i) => s + (x.p * graded[i].filter(Boolean).length) / x.d.length, 0) : 0
  const mmss = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`

  const onType = (v: string) => {
    setDrafts({ ...drafts, [sel]: v })
    if (timer.current === undefined) timer.current = window.setInterval(() => setSecs((s) => s + 1), 1000)
  }
  const grade = () => {
    window.clearInterval(timer.current); timer.current = undefined
    const res = ev.ideas.map((x) => x.d.map((l) => gradeLeaf(text, l)))
    setGraded(res.map((r) => r.map((g) => g.pass)))
    setSegs(res.map((r) => r.map((g) => g.segs)))
  }

  return (
    <>
      <Head t="Luyện viết" l="Viết dài ngắn tùy ý, như trong phòng thi. Có ý nào trong barem là được điểm ý đó." />
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <Select items={items} value={sel} onValueChange={(v) => { if (v) { setSel(v); setGraded(null) } }}>
          <SelectTrigger className="w-full sm:w-96"><SelectValue /></SelectTrigger>
          <SelectContent>{items.map((i) => <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>)}</SelectContent>
        </Select>
        <span className="ml-auto flex items-center gap-1 text-sm tabular-nums text-fog"><Timer className="size-4" />{mmss}</span>
        <span className="text-sm text-fog">{words} từ</span>
      </div>
      <p className="mb-4">Câu {ev.n}: {ev.title}</p>
      <Textarea className="min-h-72" aria-label="Bài viết" value={text} onChange={(e) => onType(e.target.value)} />
      <Button className="press mt-4" onClick={grade}>Chấm theo barem</Button>
      {graded && (
        <div className="mt-6">
          <p className="text-xl font-medium">{fmt(round2(score))} / {fmt(pts(ev))} điểm</p>
          <p className="mb-2 text-sm text-fog">Mỗi gạch nhỏ được chia đều điểm của ý. Không cần đúng từng chữ, chỉ cần đủ ý. Chữ xanh đậm là chữ còn thiếu, bạn tự tick lại nếu thấy máy chấm chưa đúng.</p>
          <ul className="flex flex-col">
            {ev.ideas.map((x, i) => (
              <li key={i} className="border-t border-tide py-3">
                <p className="flex items-baseline justify-between gap-3">
                  <b className="font-medium">{x.t}</b>
                  <span className="shrink-0 text-xs text-fog">{fmt(round2((x.p * graded[i].filter(Boolean).length) / x.d.length))} / {fmt(x.p)} đ</span>
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {x.d.map((l, k) => (
                    <li key={k}>
                      <label className="flex cursor-pointer items-start gap-3 text-sm text-bone/90">
                        <Checkbox className="mt-0.5" checked={graded[i][k]} onCheckedChange={(c) => setGraded(graded.map((g, j) => (j === i ? g.map((v, m) => (m === k ? !!c : v)) : g)))} />
                        <span>{(segs[i]?.[k] ?? [{ s: l }]).map((g, n) => (g.miss ? <b key={n} className="font-semibold text-wisp">{g.s}</b> : <span key={n}>{g.s}</span>))}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

const clean = (w: string) => w.toLowerCase().replace(/[.,;:!?"“”]/g, "")

function KeyCard({ k }: { k: { label: string; text: string } }) {
  const [v, setV] = useState("")
  const [res, setRes] = useState<{ w: string; s: "ok" | "bad" | "miss" }[] | null>(null)
  const [show, setShow] = useState(false)
  const check = () => {
    const want = k.text.split(/\s+/), got = v.trim().split(/\s+/).filter(Boolean)
    setRes(want.map((w, j) => (got[j] && clean(got[j]) === clean(w) ? { w, s: "ok" } : { w: got[j] ?? w, s: got[j] ? "bad" : "miss" })))
  }
  const ok = res?.filter((r) => r.s === "ok").length ?? 0
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <h3 className="font-medium">{k.label}</h3>
        <Textarea className="min-h-28" aria-label="Chép lại" value={v} onChange={(e) => setV(e.target.value)} />
        <div className="flex flex-wrap items-center gap-3">
          <Button className="press" onClick={check}><Check data-icon="inline-start" />Kiểm tra</Button>
          <Button variant="secondary" className="press" onClick={() => setShow(!show)}>
            {show ? <EyeOff data-icon="inline-start" /> : <Eye data-icon="inline-start" />}Xem đáp án
          </Button>
          {res && <span className="text-sm text-fog">{ok} / {res.length} từ đúng</span>}
        </div>
        {res && (
          <p className="leading-7">
            {res.map((r, i) => (
              <span key={i} className={cn("mr-1 rounded px-0.5", r.s === "bad" && "bg-ember/20 text-ember", r.s === "miss" && "text-fog underline")}>{r.w}</span>
            ))}
          </p>
        )}
        {show && <p className="rounded-lg bg-ink p-3 leading-7 text-bone/90">{k.text}</p>}
      </CardContent>
    </Card>
  )
}

export function Memorize() {
  return (
    <>
      <Head t="Học thuộc" l="Chỉ học vẹt phần bắt buộc: chủ trương, chính sách, nội dung đánh số. Chép lại từ trí nhớ rồi kiểm tra." />
      <div className="flex flex-col gap-4">{K.map((k, i) => <KeyCard key={i} k={k} />)}</div>
    </>
  )
}

