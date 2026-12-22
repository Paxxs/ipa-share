"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { CircleHelp, Grid2X2, Sparkles } from "lucide-react"
import { GlassTab, GlassTabBar } from "@moerat/liquid-glass/react"
import type { ComponentProps, ComponentType } from "react"

type GlassTabBarWithScrollProps = ComponentProps<typeof GlassTabBar> & {
  minimizeOnScroll?: boolean
}

const GlassTabBarWithScroll = GlassTabBar as ComponentType<GlassTabBarWithScrollProps>

export function GlobalTabBar() {
  const pathname = usePathname()
  const router = useRouter()
  const activePath = pathname.startsWith("/help")
    ? "/help"
    : pathname.startsWith("/about")
      ? "/about"
      : "/"

  return (
    <nav className="global-tab-bar" aria-label="全局导航">
      <GlassTabBarWithScroll
        value={activePath}
        onValueChange={(nextPath) => {
          if (nextPath !== activePath) router.push(nextPath)
        }}
        minimizeOnScroll
        aria-label="全局导航"
      >
        <GlassTab
          value="/"
          label="应用"
          icon={<Grid2X2 aria-hidden="true" />}
        />
        <GlassTab
          value="/help"
          label="帮助"
          icon={<CircleHelp aria-hidden="true" />}
        />
        <GlassTab
          value="/about"
          label="关于"
          icon={<Sparkles aria-hidden="true" />}
        />
      </GlassTabBarWithScroll>
      {/* Keep a conventional link list in the DOM for browsers without the glass runtime. */}
      <div className="sr-only">
        <Link href="/">应用</Link>
        <Link href="/help">帮助</Link>
        <Link href="/about">关于</Link>
      </div>
    </nav>
  )
}
