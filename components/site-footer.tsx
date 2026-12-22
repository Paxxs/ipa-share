export function SiteFooter() {
  return (
    <footer className="wireframe-footer mt-8 w-full scroll-mt-28 border-t text-[#969eaa]">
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
  )
}
