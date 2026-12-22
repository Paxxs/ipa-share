"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { PopoverTrigger } from "@ui-sdk/react/popover"
import {
  AlertCircle,
  CalendarDays,
  ExternalLink,
  HardDrive,
  Info,
  LoaderCircle,
  Menu,
  Package,
  PackageOpen,
  RefreshCw,
  Smartphone,
  BoxDashed,
  Tag,
  X,
} from "lucide-react"

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { Card, CardContent } from "@/components/ui/card"
import {
  GlassBadge,
  GlassCard,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassSlideToConfirm,
  GlassTabs,
} from "@/components/liquid-glass"
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
} from "@/components/liquid-glass/glass-popover"
import { GlassToaster, toast } from "@/components/liquid-glass/glass-toast"
import {
  pullPage,
  sweepFrom,
  sweepPage,
} from "@/components/liquid-glass/glass-sweep"

type IpaRelease = {
  assetId: number
  assetName: string
  downloadUrl: string
  size: number
  releaseId: number
  releaseName: string
  tagName: string
  publishedAt: string
  body: string
  bundleId: string | null
  version: string | null
  displayName: string | null
  metadataReady: boolean
}

type ApiResult = { items: IpaRelease[]; error?: string }

function formatSize(bytes: number) {
  if (bytes === 0) return "0 MB"
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value))
}

const cardColours = [
  "#0a84ff",
  "#ff6b3d",
  "#30d158",
  "#ff375f",
  "#ffd60a",
  "#bf5af2",
]

const themeSweepTune = {
  look: "band" as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}

const subscribeToHydration = () => () => {}

function ColourRow({
  shift,
  seconds,
  reverse = false,
}: {
  shift: number
  seconds: number
  reverse?: boolean
}) {
  const pills = [...cardColours, ...cardColours].map(
    (_, index) => cardColours[(index + shift) % cardColours.length]
  )

  return (
    <div
      data-glass-marquee
      className="flex w-max"
      style={
        {
          "--glass-marquee-duration": `${seconds}s`,
          animationDirection: reverse ? "reverse" : undefined,
        } as CSSProperties
      }
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, index) => (
            <span
              key={index}
              className="h-16 w-32 shrink-0 rounded-full md:h-20 md:w-40"
              style={{ background: colour }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

const cardFadeImage = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>'
)}")`
const cardFade: CSSProperties = {
  maskImage: cardFadeImage,
  WebkitMaskImage: cardFadeImage,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
}

function ThemeSunIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "block", flex: "none" }}
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ThemeMoonIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: "block", flex: "none" }}
    >
      <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 11.9319 21.9993 11.8639 21.998 11.7962C21.9924 11.5186 21.834 11.2669 21.5862 11.1417C21.3384 11.0166 21.0418 11.0385 20.8151 11.1988C19.8784 11.861 18.7358 12.25 17.5 12.25C14.3244 12.25 11.75 9.67564 11.75 6.5C11.75 5.26425 12.139 4.12157 12.8012 3.18485C12.9615 2.95819 12.9834 2.66155 12.8583 2.41377C12.7331 2.16599 12.4814 2.0076 12.2038 2.00204C12.136 2.00068 12.0681 2 12 2Z" />
    </svg>
  )
}

function ThemeToggle({
  isDark,
  onToggle,
}: {
  isDark: boolean
  onToggle: (control: HTMLButtonElement) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label="切换颜色主题"
      aria-checked={isDark}
      onClick={(event) => onToggle(event.currentTarget)}
      className="glimm-press glimm-theme-toggle"
      style={
        {
          position: "relative",
          width: "60px",
          height: "30px",
          flexShrink: 0,
          padding: 0,
          border: "none",
          borderRadius: "999px",
          background: "var(--toggle-background)",
          cursor: "pointer",
        } as CSSProperties
      }
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "3px",
          left: "3px",
          width: "27px",
          height: "24px",
          borderRadius: "999px",
          background: "var(--toggle-thumb)",
          boxShadow: "0 1px 2px var(--toggle-shadow)",
          transform: "translateX(var(--toggle-offset))",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "3px",
          display: "flex",
        }}
      >
        <span
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
            color: "var(--toggle-sun)",
          }}
        >
          <ThemeSunIcon />
        </span>
        <span
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
            color: "var(--toggle-moon)",
          }}
        >
          <ThemeMoonIcon />
        </span>
      </span>
    </button>
  )
}

export default function Page() {
  const { resolvedTheme, setTheme } = useTheme()
  const [items, setItems] = useState<IpaRelease[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<"global" | "china2">("global")
  const [installItem, setInstallItem] = useState<IpaRelease | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const slideContainer = useRef<HTMLDivElement>(null)
  const navTriggerRef = useRef<HTMLButtonElement>(null)
  const navDialogRef = useRef<HTMLDivElement>(null)
  const isDark = useSyncExternalStore(
    subscribeToHydration,
    () => resolvedTheme === "dark",
    () => false
  )

  function toggleTheme(control: HTMLButtonElement) {
    const nextTheme = isDark ? "light" : "dark"
    const change = () => {
      document.documentElement.classList.toggle("dark", nextTheme === "dark")
      document.documentElement.style.colorScheme = nextTheme
      flushSync(() => setTheme(nextTheme))
    }

    if (
      !sweepPage({
        ...sweepFrom(control, "top"),
        tune: themeSweepTune,
        work: Promise.resolve(),
        change,
      })
    ) {
      change()
    }
  }

  async function loadReleases() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch("/api/releases", { cache: "no-store" })
      const payload = (await response.json()) as ApiResult
      if (!response.ok)
        throw new Error(payload.error ?? "暂时无法读取 Releases")
      setItems(payload.items)
      toast.success("应用列表已更新")
    } catch (cause) {
      toast.error("应用列表读取失败", {
        description:
          cause instanceof Error ? cause.message : "暂时无法读取 Releases",
      })
      setError(cause instanceof Error ? cause.message : "暂时无法读取 Releases")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    fetch("/api/releases", { cache: "no-store" })
      .then(async (response) => {
        const payload = (await response.json()) as ApiResult
        if (!response.ok)
          throw new Error(payload.error ?? "暂时无法读取 Releases")
        if (active) {
          setItems(payload.items)
          setLoading(false)
        }
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error ? cause.message : "暂时无法读取 Releases"
          )
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!drawerOpen || !slideContainer.current) return
    const slider = slideContainer.current.querySelector('[role="slider"]')
    if (!slider) return
    return pullPage(slider, "bottom")
  }, [drawerOpen])

  useEffect(() => {
    if (!navOpen) return

    const previousOverflow = document.body.style.overflow
    const navTrigger = navTriggerRef.current
    const desktopMedia = window.matchMedia("(min-width: 768px)")
    const closeOnDesktop = () => {
      if (desktopMedia.matches) setNavOpen(false)
    }

    document.body.style.overflow = "hidden"
    desktopMedia.addEventListener("change", closeOnDesktop)
    const focusFrame = window.requestAnimationFrame(() => {
      navDialogRef.current
        ?.querySelector<HTMLElement>('a[href], button:not(:disabled)')
        ?.focus()
    })

    return () => {
      window.cancelAnimationFrame(focusFrame)
      desktopMedia.removeEventListener("change", closeOnDesktop)
      document.body.style.overflow = previousOverflow
      navTrigger?.focus()
    }
  }, [navOpen])

  function handleNavigationKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      setNavOpen(false)
      return
    }

    if (event.key !== "Tab") return

    const focusableElements = navDialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not(:disabled)'
    )
    if (!focusableElements?.length) return

    const firstElement = focusableElements.item(0)
    const lastElement = focusableElements.item(focusableElements.length - 1)
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement.focus()
    }
  }

  function beginInstall() {
    if (!installItem) return Promise.resolve()
    const manifestPath = `/api/releases/${installItem.releaseId}/manifest?assetId=${installItem.assetId}&source=${source}`
    const installUrl = `itms-services://?action=download-manifest&url=${encodeURIComponent(new URL(manifestPath, window.location.origin).toString())}`
    const work = Promise.resolve()
    const change = () => {
      window.location.href = installUrl
    }
    const control = slideContainer.current?.querySelector('[role="slider"]')
    if (
      !control ||
      !sweepPage({ ...sweepFrom(control, "bottom"), work, change })
    ) {
      void work.then(change)
    }
    setDrawerOpen(false)
    return work
  }

  const totalSize = useMemo(
    () => formatSize(items.reduce((sum, item) => sum + item.size, 0)),
    [items]
  )

  return (
    <main className="wireframe-shell pb-32 text-[#17202d] dark:text-[#eef0f4] md:pb-36">
      <header
        className="wireframe-header sticky top-0 z-50 h-[65px] border-b"
        inert={navOpen}
      >
        <div className="mx-auto flex h-full w-full items-center justify-between px-[calc(var(--wireframe-rail)+var(--wireframe-content-gap)+1px)]">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3"
            aria-label="内部应用分发中心首页"
          >
            <span className="grid size-9 place-items-center rounded-lg border border-[#e3e5e8] bg-white text-[#252932] dark:border-[#41454e] dark:bg-[#20232a] dark:text-[#eef0f4]">
              <Package size={18} strokeWidth={1.7} />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.03em]">
              APP·PRO
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <a
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-[#666c75] transition-colors hover:bg-black/[0.04] hover:text-[#20242a] sm:inline-flex dark:text-[#a5aab5] dark:hover:bg-white/[0.08] dark:hover:text-white"
              href="https://www.morfans.cn"
              target="_blank"
              rel="noreferrer"
            >
              Dev Blog
              <ExternalLink size={13} />
            </a>
            <button
              ref={navTriggerRef}
              type="button"
              className="grid size-9 place-items-center rounded-full text-[#666c75] transition-colors hover:bg-black/[0.04] hover:text-[#20242a] md:hidden dark:text-[#a5aab5] dark:hover:bg-white/[0.08] dark:hover:text-white"
              aria-label={navOpen ? "关闭导航菜单" : "打开导航菜单"}
              aria-expanded={navOpen}
              aria-controls="mobile-navigation"
              onClick={() => setNavOpen((open) => !open)}
            >
              {navOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <span
          aria-hidden
          className="wireframe-header-rail wireframe-header-rail--left"
        />
        <span
          aria-hidden
          className="wireframe-header-rail wireframe-header-rail--right"
        />
        <span aria-hidden className="wireframe-node wireframe-node--left" />
        <span aria-hidden className="wireframe-node wireframe-node--right" />
      </header>

      {navOpen ? (
        <div
          id="mobile-navigation"
          ref={navDialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-navigation-title"
          className="mobile-navigation-overlay"
          onKeyDown={handleNavigationKeyDown}
        >
          <h2 id="mobile-navigation-title" className="sr-only">
            移动端导航
          </h2>
          <div className="mobile-navigation-header">
            <div className="mobile-navigation-frame">
              <a
                href="#top"
                className="flex shrink-0 items-center gap-3"
                aria-label="内部应用分发中心首页"
                onClick={() => setNavOpen(false)}
              >
                <span className="grid size-9 place-items-center rounded-lg border border-[#e3e5e8] bg-white text-[#252932] dark:border-[#41454e] dark:bg-[#20232a] dark:text-[#eef0f4]">
                  <Package size={18} strokeWidth={1.7} />
                </span>
                <span className="text-[15px] font-semibold tracking-[-0.03em]">
                  APP·PRO
                </span>
              </a>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  role="switch"
                  aria-label="切换颜色主题"
                  aria-checked={isDark}
                  className="glimm-press grid size-8 place-items-center rounded-full text-[#737984] transition-colors hover:bg-black/[0.06] hover:text-[#20242a] dark:text-[#9298a4] dark:hover:bg-white/[0.08] dark:hover:text-white"
                  onClick={(event) => toggleTheme(event.currentTarget)}
                >
                  {isDark ? <ThemeMoonIcon /> : <ThemeSunIcon />}
                </button>
                <button
                  type="button"
                  className="grid size-8 place-items-center rounded-full text-[#737984] transition-colors hover:bg-black/[0.06] hover:text-[#20242a] dark:text-[#9298a4] dark:hover:bg-white/[0.08] dark:hover:text-white"
                  aria-label="关闭导航菜单"
                  onClick={() => setNavOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <span
                aria-hidden
                className="wireframe-node wireframe-node--left"
              />
              <span
                aria-hidden
                className="wireframe-node wireframe-node--right"
              />
            </div>
          </div>
          <div className="mobile-navigation-scroll">
            <nav
              aria-label="移动端主导航"
              className="mobile-navigation-links"
            >
              <div className="mobile-navigation-group">
                <p className="mobile-navigation-heading">应用</p>
                <a
                  href="#top"
                  className="mobile-navigation-link"
                  onClick={() => setNavOpen(false)}
                >
                  概览
                </a>
                <a
                  href="#routes"
                  className="mobile-navigation-link"
                  onClick={() => setNavOpen(false)}
                >
                  安装线路
                </a>
                <a
                  href="#apps"
                  className="mobile-navigation-link"
                  onClick={() => setNavOpen(false)}
                >
                  应用列表
                </a>
              </div>
              <div className="mobile-navigation-group">
                <p className="mobile-navigation-heading">资源</p>
                <a
                  href="https://www.morfans.cn"
                  target="_blank"
                  rel="noreferrer"
                  className="mobile-navigation-link"
                  onClick={() => setNavOpen(false)}
                >
                  <span>Dev Blog</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </nav>
          </div>
        </div>
      ) : null}

      <section
        id="top"
        inert={navOpen}
        className="mx-auto flex w-full flex-1 flex-col px-[calc(var(--wireframe-rail)+var(--wireframe-content-gap)+1px)] pt-5 md:pt-[94px]"
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce7ff] bg-white px-3 py-1.5 text-xs font-medium text-[#3464bf] dark:border-[#304a75] dark:bg-[#1b2433] dark:text-[#9bbcff]">
              <span className="size-1.5 rounded-full bg-[#4b82ed]" />
              By SuperPaxos
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] md:text-[42px]">
              APP·PRO 内部应用分发中心
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#667085] dark:text-[#a0a7b4]">
              请你选择线路，选择对应的应用安装至您的设备
            </p>
          </div>
          <div className="relative isolate grid min-h-[112px] grid-cols-[minmax(0,1fr)_minmax(min-content,1.4fr)] items-start gap-2 overflow-hidden rounded-3xl px-2 py-3 min-[360px]:grid-cols-[minmax(0,1fr)_minmax(min-content,1.4fr)_auto] sm:gap-3 sm:px-4 md:min-h-[164px] md:w-[min(42rem,48vw)] md:shrink-0 md:gap-4 md:px-5 md:py-4">
            <div
              aria-hidden
              className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden"
              style={cardFade}
            >
              <ColourRow shift={0} seconds={40} />
              <ColourRow shift={3} seconds={48} reverse />
            </div>
            <GlassCard
              live
              role="group"
              aria-label="可用版本"
              className="relative flex h-[76px] min-w-0 flex-col justify-center rounded-2xl p-2 sm:h-[84px] sm:p-4 md:h-24"
            >
              <div className="text-[11px] whitespace-nowrap text-[#8a94a3] dark:text-[#adb4c0]">
                可用版本
              </div>
              <div className="mt-1 text-base font-semibold whitespace-nowrap sm:text-lg">
                {loading ? "—" : items.length}
              </div>
            </GlassCard>
            <GlassCard
              live
              role="group"
              aria-label="IPA 总大小"
              className="relative flex h-[76px] min-w-0 flex-col justify-center rounded-2xl p-2 sm:h-[84px] sm:p-4 md:h-24"
            >
              <div className="text-[11px] whitespace-nowrap text-[#8a94a3] dark:text-[#adb4c0]">
                IPA 总大小
              </div>
              <div className="mt-1 text-base font-semibold whitespace-nowrap sm:text-lg">
                {loading ? "—" : totalSize}
              </div>
            </GlassCard>
            <GlassButton
              material="clear"
              size="md"
              className="relative col-start-2 w-10 justify-self-end !px-0 min-[360px]:col-start-auto"
              aria-label="刷新版本列表"
              onClick={() => void loadReleases()}
              disabled={loading}
              icon={<RefreshCw className={loading ? "animate-spin" : ""} />}
            />
          </div>
        </div>

        <div
          id="routes"
          className="mt-10 flex scroll-mt-28 flex-col gap-4 border-b border-[#e5e8ed] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#30333a]"
        >
          <GlassTabs
            aria-label="选择安装线路"
            size="lg"
            className="w-fit max-w-full self-start"
            value={source}
            onValueChange={setSource}
            options={[
              { value: "global", label: "全球" },
              { value: "china2", label: "中国线路" },
            ]}
          />
          <p className="text-xs text-[#939baa] dark:text-[#9da5b3]">
            {source === "global"
              ? "全球范围的网络支持（注：中国大陆不在全球范围）"
              : "中国大陆线路为实验性，可能不稳定或失效"}
          </p>
        </div>

        {error ? (
          <div
            className="mt-8 flex items-start gap-3 rounded-xl border border-[#f1d1d1] bg-white p-5 text-sm text-[#a33b3b] dark:border-[#633b42] dark:bg-[#261a1e] dark:text-[#ffaaaa]"
            role="alert"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">无法加载应用列表</p>
              <p className="mt-1 text-[#7d6262] dark:text-[#d8a5aa]">{error}</p>
              <button
                className="mt-3 font-medium underline underline-offset-4"
                onClick={() => void loadReleases()}
              >
                重试
              </button>
            </div>
          </div>
        ) : null}

        <div id="apps" className="mt-5 flex flex-1 scroll-mt-28 flex-col gap-3">
          {loading ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#e7eaf0] bg-white py-16 text-sm text-[#778293] dark:border-[#303640] dark:bg-[#191c22] dark:text-[#a5adba]">
              <LoaderCircle size={17} className="animate-spin" />
              正在获取 Releases…
            </div>
          ) : null}
          {!loading && !error && items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d9dee7] bg-white px-6 py-16 text-center dark:border-[#353a44] dark:bg-[#191c22]">
              <Package
                className="mx-auto text-[#9aa3b2] dark:text-[#929baa]"
                size={28}
              />
              <p className="mt-3 font-medium">还没有可用的 IPA</p>
              <p className="mt-1 text-sm text-[#7b8492] dark:text-[#a5adba]">
                请等待管理员上传应用，上传之后这里会自动显示
              </p>
            </div>
          ) : null}
          {!loading &&
            items.map((item) => {
              const id = `${item.releaseId}-${item.assetId}`
              const displayName = item.displayName || item.releaseName
              return (
                <article key={id}>
                  <Card className="overflow-hidden border-[#e7eaf0] bg-white py-0 transition-shadow hover:shadow-[0_8px_30px_rgba(26,45,79,0.05)] dark:border-[#303640] dark:bg-[#191c22] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
                    <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-[#eff4ff] text-[#4675d8] dark:bg-[#202b3e] dark:text-[#9bbcff]">
                          <BoxDashed size={21} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="truncate text-[16px] font-semibold tracking-[-0.02em]">
                              {displayName}
                            </h2>
                            <span className="rounded-md bg-[#f0f3f7] px-2 py-0.5 font-mono text-[11px] text-[#697586] dark:bg-[#292e37] dark:text-[#c0c7d2]">
                              {item.version ? `v${item.version}` : item.tagName}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#86909f] dark:text-[#a4acb9]">
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays size={13} />
                              {formatDate(item.publishedAt)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <HardDrive size={13} />
                              {formatSize(item.size)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <PackageOpen size={13} />
                              {item.releaseName}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Tag size={13} />
                              {item.tagName}
                            </span>
                          </div>
                          <p className="mt-2 truncate text-xs text-[#9aa3b1] dark:text-[#929baa]">
                            {item.assetName}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center justify-end gap-2 pl-16 sm:justify-start sm:pl-0">
                        <GlassPopover>
                          <GlassButtonGroup
                            aria-label={`${displayName} 操作`}
                            className="bg-[#2864dc] text-white"
                          >
                            <GlassButtonGroupItem
                              aria-label={`安装 ${displayName}`}
                              onClick={() => {
                                setInstallItem(item)
                                setDrawerOpen(true)
                              }}
                            >
                              <Smartphone aria-hidden="true" />
                              安装
                            </GlassButtonGroupItem>
                            <GlassButtonGroupSeparator />
                            <PopoverTrigger
                              render={
                                <GlassButtonGroupItem
                                  aria-label={`查看 ${displayName} 的包名`}
                                  className="px-0"
                                >
                                  <Info aria-hidden="true" />
                                </GlassButtonGroupItem>
                              }
                            />
                          </GlassButtonGroup>
                          <GlassPopoverContent align="end">
                            <GlassPopoverTitle>应用包名</GlassPopoverTitle>
                            <GlassPopoverDescription className="font-mono break-all">
                              {item.bundleId || "等待应用元数据解析"}
                            </GlassPopoverDescription>
                            <GlassPopoverClose>关闭</GlassPopoverClose>
                          </GlassPopoverContent>
                        </GlassPopover>
                      </div>
                    </CardContent>
                  </Card>
                </article>
              )
            })}
        </div>
      </section>
      <footer
        id="about"
        className="wireframe-footer mt-8 w-full scroll-mt-28 border-t text-[#969eaa] dark:text-[#969eaa]"
      >
        <div className="wireframe-footer-frame flex flex-col gap-2 pt-5 pb-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>本站为内部用户分发所用</span>
          <span>中国线路为第三方公益，不保证可用性与隐私。</span>
          <span
            aria-hidden="true"
            className="wireframe-node wireframe-node--left wireframe-footer-node"
          />
          <span
            aria-hidden="true"
            className="wireframe-node wireframe-node--right wireframe-footer-node"
          />
        </div>
      </footer>
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="install-drawer">
          <DrawerHeader className="install-drawer-header mx-auto w-full max-w-xl">
            <DrawerTitle className="text-xl font-semibold">
              仅限内部成员安装
            </DrawerTitle>
            <DrawerDescription className="mx-auto max-w-md text-sm leading-6 text-[#667085] dark:text-[#a0a7b4]">
              本应用仅供内部成员使用。非内部成员无法完成安装，请确认您符合使用资格后继续。
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="install-drawer-body mx-auto w-full max-w-xl overflow-hidden">
            {installItem ? (
              <div className="install-drawer-app rounded-2xl border border-[#e8ebef] bg-[#f8faff] p-4 dark:border-[#303640] dark:bg-[#1d222b]">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#17202d] dark:text-[#eef0f4]">
                      {installItem.displayName || installItem.releaseName}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#778293] dark:text-[#a5adba]">
                      {installItem.version
                        ? `v${installItem.version}`
                        : installItem.tagName}
                    </p>
                  </div>
                  {source === "global" ? (
                    <GlassBadge className="bg-[#2864dc] text-white">
                      稳定线路
                    </GlassBadge>
                  ) : (
                    <GlassBadge className="bg-[#b7791f] text-white">
                      实验性线路
                    </GlassBadge>
                  )}
                </div>
              </div>
            ) : null}
            <div
              className="install-drawer-slide mx-auto mt-6 w-full max-w-xl rounded-[80px] px-8 pt-3 pb-16"
              data-sweep-keep=""
              ref={slideContainer}
            >
              <GlassSlideToConfirm
                size="xl"
                pendingLabel="正在启动安装"
                successLabel="正在跳转"
                errorLabel="启动失败，请重试"
                fillClassName="bg-[#2864dc] text-white"
                onConfirm={beginInstall}
              >
                滑动以确认并安装
              </GlassSlideToConfirm>
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <GlassToaster side="bottom" aria-label="通知" />
    </main>
  )
}
