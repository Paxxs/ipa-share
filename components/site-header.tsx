"use client"

import Link from "next/link"
import { ExternalLink, Package } from "lucide-react"
import { useTheme } from "next-themes"
import { flushSync } from "react-dom"
import { useSyncExternalStore, type CSSProperties } from "react"
import { sweepFrom, sweepPage } from "@/components/liquid-glass/glass-sweep"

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
      <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 21.998 17.5228 21.998 11.796C21.992 11.518 21.834 11.266 21.586 11.142C21.338 11.016 21.042 11.038 20.815 11.199C19.878 11.861 18.735 12.25 17.5 12.25C14.324 12.25 11.75 9.676 11.75 6.5C11.75 5.264 12.139 4.122 12.801 3.185C12.962 2.958 12.983 2.662 12.858 2.414C12.733 2.166 12.481 2.008 12.204 2.002C12.136 2.001 12.068 2 12 2Z" />
    </svg>
  )
}

export function SiteHeader() {
  const { setTheme, resolvedTheme } = useTheme()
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

  return (
    <header className="wireframe-header sticky top-0 z-50 h-[65px] border-b">
      <div className="mx-auto flex h-full w-full items-center justify-between px-[calc(var(--wireframe-rail)+var(--wireframe-content-gap)+1px)]">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="内部应用分发中心首页"
        >
          <span className="grid size-9 place-items-center rounded-lg border border-[#e3e5e8] bg-white text-[#252932] dark:border-[#41454e] dark:bg-[#20232a] dark:text-[#eef0f4]">
            <Package size={18} strokeWidth={1.7} />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.03em]">
            APP·PRO
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-label="切换颜色主题"
            aria-checked={isDark}
            onClick={(event) => toggleTheme(event.currentTarget)}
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
          <a
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-[#666c75] transition-colors hover:bg-black/[0.04] hover:text-[#20242a] sm:inline-flex dark:text-[#a5aab5] dark:hover:bg-white/[0.08] dark:hover:text-white"
            href="https://www.morfans.cn"
            target="_blank"
            rel="noreferrer"
          >
            Dev Blog
            <ExternalLink size={13} />
          </a>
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
  )
}
