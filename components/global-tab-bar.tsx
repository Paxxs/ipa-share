"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CircleHelp, Grid2X2, Sparkles } from "lucide-react"
import type { CSSProperties } from "react"

const tabs = [
  { href: "/", label: "应用", icon: Grid2X2 },
  { href: "/help", label: "帮助", icon: CircleHelp },
  { href: "/about", label: "关于", icon: Sparkles },
] as const

function isCurrentPath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href)
}

export function GlobalTabBar() {
  const pathname = usePathname()
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => isCurrentPath(pathname, tab.href))
  )

  return (
    <nav className="global-tab-bar" aria-label="全局导航">
      <div
        className="global-tab-bar__surface"
        data-active={tabs[activeIndex].href.slice(1) || "apps"}
        style={{ "--tab-index": activeIndex } as CSSProperties}
      >
        {tabs.map(({ href, label, icon: Icon }) => {
          const current = isCurrentPath(pathname, href)

          return (
            <Link
              key={href}
              href={href}
              className="global-tab-bar__item"
              aria-current={current ? "page" : undefined}
            >
              <span className="global-tab-bar__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={current ? 2.2 : 1.8} />
              </span>
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
