import { ArrowUpRight, Check, Mail, ShieldCheck } from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import AnimatedContent from "@/components/AnimatedContent"

export const metadata = {
  title: "帮助 · APP·PRO",
  description: "APP·PRO 内部应用分发站的使用帮助与加入说明。",
}

const joinEmail = "nacelle-lowbrow3u@icloud.com"

const steps = [
  {
    number: "01",
    title: "选择应用与线路",
    description:
      "在应用页找到需要的版本。全球线路适合大多数网络环境，中国线路用于中国大陆访问，当前仍属于实验性线路。",
  },
  {
    number: "02",
    title: "确认应用信息",
    description:
      "点击应用卡片上的安装按钮，检查版本号与线路标识，确认安装的是你需要的版本。",
  },
  {
    number: "03",
    title: "滑动完成安装",
    description:
      "在底部抽屉中滑动确认。系统会唤起 iOS 的安装流程，回到设备桌面即可查看安装进度。",
  },
]

const questions = [
  {
    question: "为什么看不到可用应用？",
    answer:
      "应用列表来自管理员维护的 Releases。如果页面提示暂时无法读取，请稍后刷新，或者通过加入邮箱联系支持。",
  },
  {
    question: "中国线路什么时候使用？",
    answer:
      "当全球线路在你的网络环境中访问不稳定时，可以切换中国线路。该线路为实验性线路，可能出现波动或失效。",
  },
  {
    question: "安装后提示无法验证怎么办？",
    answer:
      "请先确认设备网络正常，并保持设备时间自动设置。仍无法验证时，请把应用名称、版本号和截图发给支持人员。",
  },
]

export default function HelpPage() {
  return (
    <main className="wireframe-shell pb-32 text-[#17202d] md:pb-36 dark:text-[#eef0f4]">
      <SiteHeader />

      <div className="info-page-content">
        <section className="info-page-intro" aria-labelledby="help-title">
          <h1 id="help-title">像在 AppStore 一样安装未上架的应用</h1>
          <p>
            APP·PRO 为内部会员提供统一的 iOS
            应用分发入口。只需选择应用、确认线路，即刻安装完成。
          </p>
        </section>

        <AnimatedContent
          className="member-callout info-card-surface"
          distance={40}
          duration={0.8}
        >
          <div className="member-callout__icon" aria-hidden="true">
            <ShieldCheck size={22} strokeWidth={1.8} />
          </div>
          <div>
            <p className="member-callout__eyebrow">会员专属</p>
            <h2 id="member-title">这是面向内部成员的专属应用下载站</h2>
            <p>
              本站是内部会员专属应用下载站，非内部成员无法完成安装。
              如果您想加入请发邮件到{" "}
              <a href={`mailto:${joinEmail}`}>{joinEmail}</a>{" "}
              请求加入（会收取年度订阅费用），我们提供全程的技术支持。
            </p>
          </div>
        </AnimatedContent>

        <section className="help-section" aria-labelledby="install-title">
          <AnimatedContent trigger="mount" distance={40} duration={0.8}>
            <div className="help-section__heading">
              <h2 id="install-title">三步完成安装</h2>
            </div>
            <ol className="help-steps info-card-list">
              {steps.map((step) => (
                <li key={step.number} className="help-step info-card-surface">
                  <span className="help-step__number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <Check
                    className="help-step__check"
                    size={18}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
          </AnimatedContent>
        </section>

        <section className="help-section" aria-labelledby="questions-title">
          <div className="help-section__heading">
            <h2 id="questions-title">常见问题</h2>
          </div>
          <AnimatedContent
            className="faq-list info-card-list"
            distance={40}
            duration={0.8}
          >
            {questions.map((item) => (
              <article
                key={item.question}
                className="faq-item info-card-surface"
              >
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </AnimatedContent>
        </section>

        <section className="help-contact" aria-labelledby="contact-title">
          <div>
            <p className="info-kicker">人工支持</p>
            <h2 id="contact-title">把问题交给我们。</h2>
            <p>
              描述你的设备、应用和遇到的提示，我们会从加入、安装到使用全程协助。
            </p>
          </div>
          <a className="info-button" href={`mailto:${joinEmail}`}>
            <Mail size={17} aria-hidden="true" />
            发邮件联系支持
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </div>
      <SiteFooter />
    </main>
  )
}
