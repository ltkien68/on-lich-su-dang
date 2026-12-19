import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Overview, Timeline, Context, MindMap, Writing, Memorize } from "@/pages"
import logo from "@/assets/logo.png"

const PAGES = [
  ["tong-quan", "Tổng quan", Overview],
  ["timeline", "Timeline", Timeline],
  ["boi-canh", "Bối cảnh", Context],
  ["so-do", "Sơ đồ tư duy", MindMap],
  ["luyen-viet", "Luyện viết", Writing],
  ["hoc-thuoc", "Học thuộc", Memorize],
] as const

const read = () => location.hash.slice(1) || "tong-quan"

export default function App() {
  const [page, setPage] = useState(read)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => { setPage(read()); setOpen(false); window.scrollTo(0, 0) }
    window.addEventListener("hashchange", f)
    return () => window.removeEventListener("hashchange", f)
  }, [])
  const Page = (PAGES.find((p) => p[0] === page) ?? PAGES[0])[2]

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-tide bg-abyss">
        <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between px-4 lg:grid lg:h-11 lg:grid-cols-[1fr_auto_1fr]">
          <a href="#tong-quan" className="flex items-center gap-2 text-bone">
            <img src={logo} alt="logo" className="size-5 text-wisp" />
            <span className="text-[17px] font-semibold leading-none">Ôn Lịch sử Đảng</span>
          </a>
          <nav className="hidden items-stretch gap-5 self-stretch lg:flex">
            {PAGES.map(([k, n]) => (
              <a key={k} href={"#" + k} aria-current={k === page ? "page" : undefined}
                className={cn("flex items-center px-2 text-xs tracking-[-0.01em] transition-colors duration-200", k === page ? "text-bone" : "text-bone/80 hover:text-bone")}>
                {n}
              </a>
            ))}
          </nav>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="rise flex flex-col gap-1 border-t border-tide bg-abyss p-4 lg:hidden">
            {PAGES.map(([k, n]) => (
              <a key={k} href={"#" + k} className={cn("rounded-md px-3 py-2 text-sm hover:bg-tide", k === page ? "text-wisp" : "text-bone")}>{n}</a>
            ))}
          </nav>
        )}
      </header>
      <main key={page} className="rise mx-auto w-full max-w-5xl px-4 pb-24 pt-8">
        <Page />
      </main>
    </>
  )
}
