import Link from "next/link"
import { ArrowUpRight, Layers3, Sparkles, Wrench } from "lucide-react"
import FluidGlass from "@/components/FluidGlass"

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
    <main className="about-page-shell">
      <header className="info-page-header about-page-header">
        <Link href="/" className="info-brand" aria-label="返回应用首页">
          <span className="info-brand__mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>APP·PRO</span>
        </Link>
        <span className="info-page-header__meta">STUDIO / 01</span>
      </header>

      <div className="about-page-content">
        <section className="about-prism-hero" aria-labelledby="about-title">
          <div className="about-prism-hero__grid" aria-hidden="true" />
          <div className="about-prism-hero__glow about-prism-hero__glow--left" aria-hidden="true" />
          <div className="about-prism-hero__glow about-prism-hero__glow--right" aria-hidden="true" />
          <div className="about-prism-fluid" aria-hidden="true">
            <FluidGlass
              text="APP·P RO"
              textColor="#f7fbff"
              fontFamily="Inter"
              fontWeight={700}
              fontSize={72}
              shape="prism"
              shapes={["prism"]}
              size={320}
              refraction={1.1}
              dispersion={0.4}
              reflection={1.2}
              frost={0.12}
              color="#dff4ff"
              tint={0.15}
              shadow={0.7}
              elevation={0.55}
              interaction="follow"
              smoothness={0.58}
              wobble={0.35}
              spin={0.08}
              idle
              morphOnClick={false}
              position={[0.5, 0.46]}
              className="about-prism-fluid__canvas"
            />
            <div className="about-prism-fluid__content">
              <p>INDEPENDENT DEVELOPMENT STUDIO</p>
              <span>BUILD / SHIP / SUPPORT</span>
            </div>
          </div>
          <h1 id="about-title" className="sr-only">APP·P RO</h1>
        </section>

        <section className="about-intro" aria-labelledby="mission-title">
          <p className="info-kicker">我们的使命</p>
          <h2 id="mission-title">少一点等待，多一点创造。</h2>
          <p>
            APP·PRO 来自一个独立开发工作室。我们关注那些每天都会发生、却总被忽略的摩擦，把复杂的技术工作变成简单、稳定、值得信赖的体验。
          </p>
          <p>
            从第一行代码到上线后的每一次支持，我们亲自参与。我们不追逐热闹的功能清单，只持续把真正有用的产品做深、做稳、做出自己的判断。
          </p>
        </section>

        <section className="about-principles" aria-labelledby="principles-title">
          <div className="help-section__heading">
            <p className="info-kicker">工作方式</p>
            <h2 id="principles-title">独立，所以更接近问题。</h2>
          </div>
          <div className="principle-grid">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="principle-card">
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
          </div>
        </section>

        <section className="about-closing" aria-labelledby="closing-title">
          <div>
            <p className="info-kicker">继续向前</p>
            <h2 id="closing-title">今天，就从一个更顺手的入口开始。</h2>
          </div>
          <Link href="/" className="info-button">
            查看应用
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  )
}
