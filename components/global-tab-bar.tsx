"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { CircleHelp, Grid2X2, Sparkles } from "lucide-react"
import { GlassTab, GlassTabBar } from "@moerat/liquid-glass/react"

export function GlobalTabBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [minimized, setMinimized] = useState(false)
  const activePath = pathname.startsWith("/help")
    ? "/help"
    : pathname.startsWith("/about")
      ? "/about"
      : "/"

  useEffect(() => {
    router.prefetch("/")
    router.prefetch("/help")
    router.prefetch("/about")
  }, [router])

  return (
    <nav
      className="global-tab-bar"
      aria-label="全局导航"
      data-minimized={minimized || undefined}
      onClick={() => setMinimized(false)}
    >
      <GlassTabBar
        minimizeOnScroll
        onMinimizedChange={setMinimized}
        value={activePath}
        onValueChange={(nextPath) => {
          setMinimized(false)
          if (nextPath !== activePath) router.push(nextPath)
        }}
        aria-label="全局导航"
      >
        <GlassTab
          value="/"
          label="应用"
          icon={<Grid2X2 aria-hidden="true" />}
          onPointerEnter={() => router.prefetch("/")}
        />
        <GlassTab
          value="/help"
          label="帮助"
          icon={<CircleHelp aria-hidden="true" />}
          onPointerEnter={() => router.prefetch("/help")}
        />
        <GlassTab
          value="/about"
          label="关于"
          icon={<Sparkles aria-hidden="true" />}
          onPointerEnter={() => router.prefetch("/about")}
        />
      </GlassTabBar>
      {/* Keep a conventional link list in the DOM for browsers without the glass runtime. */}
      <div className="sr-only">
        <Link href="/" prefetch={false}>应用</Link>
        <Link href="/help" prefetch={false}>帮助</Link>
        <Link href="/about" prefetch={false}>关于</Link>
      </div>
    </nav>
  )
}
