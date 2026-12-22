import { Layers3, Sparkles, Wrench } from "lucide-react"
import FluidGlass from "@/components/FluidGlass"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import AnimatedContent from "@/components/AnimatedContent"

export const metadata = {
  title: "关于 · APP·PRO",
  description: "了解 APP·PRO 背后的使命与独立开发工作室。",
}

const principles = [
  {
    icon: Layers3,
    title: "让工具随手可得",
    description:
      "我们把分散的构建、发布与安装流程收拢到一个入口，让内部团队把时间留给真正重要的工作。",
  },
  {
    icon: Wrench,
    title: "把细节做到可靠",
    description:
      "版本信息、线路选择、安装反馈，每一个看似细小的环节都值得被认真打磨。",
  },
  {
    icon: Sparkles,
    title: "持续做有用的东西",
    description:
      "我们相信独立开发不等于孤军奋战。每一次迭代都回应真实需求，让产品在日常使用里变得更好。",
  },
]

export default function AboutPage() {
  return (
    <main className="wireframe-shell pb-32 text-[#17202d] md:pb-36 dark:text-[#eef0f4]">
      <SiteHeader />

      <div className="about-page-content">
        <section className="about-fluid-hero" aria-labelledby="about-title">
          <div className="about-fluid-hero__canvas">
            <FluidGlass text="APP·P RO" shape="prism" />
          </div>
          <h1 id="about-title" className="sr-only">
            APP·P RO
          </h1>
        </section>

        <section className="about-intro" aria-labelledby="mission-title">
          <h2 id="mission-title">少一点等待，多一点创造。</h2>
          <p>
            APP·PRO
            来自一个独立开发工作室。我们关注那些每天都会发生、却总被忽略的摩擦，把复杂的技术工作变成简单、稳定、值得信赖的体验。
          </p>
          <p>
            从第一行代码到上线后的每一次支持，我们亲自参与。我们不追逐热闹的功能清单，只持续把真正有用的产品做深、做稳、做出自己的判断。
          </p>
        </section>

        <section
          className="about-principles"
          aria-labelledby="principles-title"
        >
          <div className="help-section__heading">
            <h2 id="principles-title">独立，所以更接近问题。</h2>
          </div>
          <AnimatedContent
            className="principle-grid info-card-list"
            distance={40}
            duration={0.8}
            stagger={0.08}
          >
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="principle-card info-card-surface">
                <div className="principle-card__topline">
                  <span className="principle-card__icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </AnimatedContent>
        </section>
      </div>
      <SiteFooter />
    </main>
  )
}
