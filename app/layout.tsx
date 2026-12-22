import { Geist_Mono, Inter } from "next/font/google"
import type { Viewport } from "next"

import "./globals.css"
import { GlassScene } from "@moerat/liquid-glass/react"
import { ThemeProvider } from "@/components/theme-provider"
import { GlobalTabBar } from "@/components/global-tab-bar"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "APP·PRO",
  description: "内部 iOS 应用分发与安装。",
}

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
}

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="bg-background">
        <ThemeProvider>
          <GlassScene
            className="site-glass-scene"
            appearance="auto"
            material="regular"
          >
            {children}
            <GlobalTabBar />
          </GlassScene>
        </ThemeProvider>
      </body>
    </html>
  )
}
