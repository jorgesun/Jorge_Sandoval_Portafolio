import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  FlaskConical,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react"

export const metadata: Metadata = {
  title: "AI in Practice | Jorge Sandoval",
  description:
    "How a manufacturing engineer uses AI to build working tools: four apps, shared databases and a daily workflow, plus what that can mean for an engineering team.",
}

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "4", label: "apps built and in use" },
  { value: "600+", label: "code changes since May 2026" },
  { value: "119", label: "automated test files" },
  { value: "iPhone + web", label: "same data on both" },
]

const matrixPoints = [
  "Given a mold, it ranks the injection machines that can run it, and answers the reverse question: which molds fit a machine.",
  "Same answers as the original Excel: checked automatically against 30 molds calculated by the workbook itself.",
  "One shared database for the team instead of copies of a spreadsheet. Every edit records who made it, and editing is PIN-protected.",
  "Imports validate the data and flag bad records before they spread.",
  "Colleagues open a read-only copy from the shared drive, with nothing to install.",
]

const apps = [
  {
    name: "Sobres",
    tagline: "Personal budgeting, envelope method",
    points: [
      "iPhone app and web app working on one cloud database",
      "Each user can only see their own data, enforced by the database itself",
      "Budgets, accounts, scheduled payments, savings goals and reports",
    ],
    images: [
      { src: "/images/ai/sobres-presupuesto-desktop.jpg", w: 1440, h: 900, alt: "Sobres budget screen with sample data" },
      { src: "/images/ai/sobres-reportes-desktop.jpg", w: 1440, h: 900, alt: "Sobres spending reports with sample data" },
    ],
  },
  {
    name: "TareasGTD",
    tagline: "Task manager built on Getting Things Done",
    points: [
      "Quick capture in plain language: “call supplier @phone tomorrow !high”",
      "The same task logic runs on the iPhone and on the web (tareasgtd.com)",
      "Connected to my notes system, so my daily plan pulls live tasks",
    ],
    images: [
      { src: "/images/ai/tareasgtd-proximos-desktop.jpg", w: 1800, h: 1125, alt: "TareasGTD upcoming tasks with sample data" },
    ],
  },
  {
    name: "TradingSun",
    tagline: "Market charts and price alerts",
    points: [
      "Charts with standard indicators (EMA, RSI, MACD, volume profile)",
      "Watchlists and price alerts, no subscription",
      "Native iPhone app plus a web terminal",
    ],
    images: [
      { src: "/images/ai/tradingsun-web-aapl.jpg", w: 1800, h: 975, alt: "TradingSun chart of a public stock" },
    ],
  },
]

const daily = [
  {
    icon: Brain,
    title: "A second brain",
    text: "My notes, projects and people live in one knowledge base. Each morning AI drafts my plan from open tasks and commitments; each week it writes a synthesis of what moved and what didn't.",
  },
  {
    icon: FileText,
    title: "Engineering documents",
    text: "Capital requests, corrective actions and audit checklists. AI drafts against the procedure; I check every claim against the source before anything goes out.",
  },
  {
    icon: FlaskConical,
    title: "Data and analysis",
    text: "DOE, statistics and process data. Instead of rebuilding the same spreadsheet each month, I turn it into a script or a small tool that gives the same answer every time.",
  },
  {
    icon: ClipboardCheck,
    title: "Verification as a habit",
    text: "AI output is a draft until it is checked: with tests, with the original data, with the procedure. That habit is what separates useful AI from confident mistakes.",
  },
]

const sharedData = [
  "One source of truth instead of spreadsheets passed around by email",
  "Clear access: who can read, who can edit",
  "A record of who changed what, and when",
  "Validation when data comes in, not after a bad decision",
  "Backups and a way back",
  "Confidential data stays inside company-approved tools",
]

const offer = [
  {
    icon: Users,
    level: "Basic",
    who: "Everyone on the team",
    points: [
      "Safe everyday use: what to paste and what never to paste",
      "Asking well: context, examples, constraints",
      "Checking the answer before using it",
    ],
  },
  {
    icon: GraduationCap,
    level: "Intermediate",
    who: "Engineers and analysts",
    points: [
      "Automating recurring reports",
      "Turning a critical spreadsheet into a reliable tool",
      "Drafting technical documents from templates and procedures",
    ],
  },
  {
    icon: Database,
    level: "Shared",
    who: "The whole organization",
    points: [
      "A shared library of proven prompts and templates",
      "Team knowledge bases AI can work from",
      "Shared databases for team tools, with the guardrails above",
    ],
  },
]

// ─── UI ──────────────────────────────────────────────────────────────────────

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="font-mono text-sm text-[#4A9ED6]">{n}</span>
      <h2 className="font-[family-name:var(--font-syne)] font-bold text-2xl md:text-3xl text-[#E8F4FD]">
        {children}
      </h2>
      <div className="flex-1 h-px bg-[rgba(74,158,214,0.2)]" />
    </div>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-0.5 text-xs font-mono text-[#4A9ED6] border border-[rgba(74,158,214,0.3)] rounded bg-[rgba(74,158,214,0.05)]">
      {children}
    </span>
  )
}

function Shot({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
  return (
    <div className="rounded-lg overflow-hidden border border-[rgba(74,158,214,0.25)] bg-[#0D2440]">
      <Image src={src} width={w} height={h} alt={alt} className="w-full h-auto" sizes="(min-width: 1024px) 600px, 100vw" />
    </div>
  )
}

export default function AiPage() {
  return (
    <main className="min-h-screen bg-[#0A1F35] text-[#E8F4FD] overflow-x-hidden">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-[#0A1F35]/90 backdrop-blur-md border-b border-[rgba(74,158,214,0.2)]">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-[family-name:var(--font-syne)] font-bold text-xl hover:text-[#4A9ED6] transition-colors">
            JS<span className="text-[#4A9ED6]">.</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="font-mono text-sm text-[#7BA3C4] hover:text-[#4A9ED6] transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-4 h-4" /> Portfolio
            </Link>
            <Link
              href="/cv"
              className="font-mono text-sm font-semibold px-4 py-1.5 rounded-lg border border-[rgba(74,158,214,0.5)] text-[#4A9ED6] hover:bg-[rgba(74,158,214,0.12)] transition-all"
            >
              CV
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 dot-grid" />
        <div className="absolute inset-0 hero-glow" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-sm text-[#4A9ED6] tracking-wider mb-4">AI IN PRACTICE</p>
          <h1 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight mb-6">
            I use AI to build working tools, not just to chat.
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#7BA3C4] max-w-3xl">
            I&apos;m a manufacturing engineer, not a software developer. In 2026 I built four apps that I and my colleagues
            use every day, by directing AI: writing the requirements, reviewing every change and testing against real
            data. The method matters more than the tool, and the method can be taught.
          </p>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-xl p-5">
                <div className="font-[family-name:var(--font-syne)] font-bold text-2xl md:text-3xl text-[#4A9ED6]">{s.value}</div>
                <div className="mt-1 text-sm text-[#7BA3C4]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-24">
        {/* Featured: shop floor */}
        <section>
          <SectionTitle n="01">From the shop floor</SectionTitle>
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#4A9ED6] to-[#2D6BA0]" />
            <div className="p-6 md:p-10 grid md:grid-cols-5 gap-8">
              <div className="md:col-span-3">
                <h3 className="font-[family-name:var(--font-syne)] font-bold text-2xl mb-2">Machine Selection Matrix</h3>
                <p className="text-[#7BA3C4] mb-6">
                  A macro-driven Excel workbook that only a few people could maintain, rebuilt as a web app the molding
                  engineers share on the plant network.
                </p>
                <ul className="space-y-3">
                  {matrixPoints.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-[#C9DDEE]">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[#4A9ED6] mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2 flex flex-col justify-between gap-6 rounded-lg border border-[rgba(74,158,214,0.2)] bg-[rgba(74,158,214,0.04)] p-6">
                <div>
                  <p className="font-mono text-xs text-[#4A9ED6] mb-3">WHY IT MATTERS</p>
                  <p className="text-sm leading-relaxed text-[#C9DDEE]">
                    Critical knowledge trapped in a spreadsheet becomes a shared, tested tool with one database, a
                    change history and controlled access. The same pattern applies to many spreadsheets in any plant.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#4A9ED6] mb-3">BUILT WITH</p>
                  <div className="flex flex-wrap gap-2">
                    <Tag>TypeScript</Tag>
                    <Tag>SQLite</Tag>
                    <Tag>Fastify</Tag>
                    <Tag>React</Tag>
                    <Tag>Excel parity tests</Tag>
                  </div>
                </div>
                <p className="text-xs text-[#7BA3C4]">No screenshots here: it holds company data.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Personal apps */}
        <section>
          <SectionTitle n="02">Apps I built on my own time</SectionTitle>
          <div className="space-y-16">
            {apps.map((app, i) => (
              <div key={app.name} className="grid lg:grid-cols-5 gap-8 items-center">
                <div className={`lg:col-span-2 ${i % 2 ? "lg:order-2" : ""}`}>
                  <h3 className="font-[family-name:var(--font-syne)] font-bold text-2xl mb-1">{app.name}</h3>
                  <p className="font-mono text-sm text-[#4A9ED6] mb-5">{app.tagline}</p>
                  <ul className="space-y-3">
                    {app.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-[#C9DDEE]">
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#4A9ED6] mt-0.5" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`lg:col-span-3 space-y-4 ${i % 2 ? "lg:order-1" : ""}`}>
                  {app.images.map((img) => (
                    <Shot key={img.src} {...img} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-[#7BA3C4]">Screenshots use demo accounts with sample data. The apps&apos; interface is in Spanish.</p>
        </section>

        {/* Daily work */}
        <section>
          <SectionTitle n="03">How AI fits my daily work</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            {daily.map((d) => (
              <div key={d.title} className="glass-card rounded-xl p-6">
                <div className="w-11 h-11 rounded-lg bg-[rgba(74,158,214,0.1)] border border-[rgba(74,158,214,0.3)] flex items-center justify-center mb-4">
                  <d.icon className="w-5 h-5 text-[#4A9ED6]" />
                </div>
                <h3 className="font-[family-name:var(--font-syne)] font-bold text-lg mb-2">{d.title}</h3>
                <p className="text-sm leading-relaxed text-[#7BA3C4]">{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Shared data */}
        <section>
          <SectionTitle n="04">Shared data, done right</SectionTitle>
          <div className="grid md:grid-cols-5 gap-8 items-start">
            <p className="md:col-span-2 text-[#C9DDEE] leading-relaxed">
              AI is most useful when a team works from the same data. That only works if the data can be trusted. Every
              tool above follows the same rules, and they are the ones I would bring to a team.
            </p>
            <ul className="md:col-span-3 grid sm:grid-cols-2 gap-3">
              {sharedData.map((s) => (
                <li key={s} className="glass-card rounded-lg p-4 flex gap-3 text-sm text-[#C9DDEE]">
                  <ShieldCheck className="w-5 h-5 shrink-0 text-[#4A9ED6]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Offer */}
        <section>
          <SectionTitle n="05">What I can bring to a team</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6">
            {offer.map((o) => (
              <div key={o.level} className="glass-card rounded-xl overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#4A9ED6] to-[#2D6BA0]" />
                <div className="p-6">
                  <o.icon className="w-6 h-6 text-[#4A9ED6] mb-4" />
                  <h3 className="font-[family-name:var(--font-syne)] font-bold text-xl">{o.level}</h3>
                  <p className="font-mono text-xs text-[#4A9ED6] mb-4">{o.who}</p>
                  <ul className="space-y-2">
                    {o.points.map((p) => (
                      <li key={p} className="text-sm leading-relaxed text-[#7BA3C4] flex gap-2">
                        <span className="text-[#4A9ED6]">›</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="glass-card rounded-xl p-8 md:p-12 text-center">
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-2xl md:text-3xl mb-3">
            Happy to show any of this live
          </h2>
          <p className="text-[#7BA3C4] mb-8">A 20-minute demo is the fastest way to see what is possible.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:jorgesun@gmail.com?subject=AI%20demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4A9ED6] text-[#0A1F35] font-semibold hover:bg-[#6BB3E3] transition-colors"
            >
              <Mail className="w-4 h-4" /> Email me
            </a>
            <a
              href="https://linkedin.com/in/jorgesandoval"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[rgba(74,158,214,0.5)] text-[#4A9ED6] font-semibold hover:bg-[rgba(74,158,214,0.12)] transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
