import { getRelease, getRepository, isTrustedReleaseUrl } from "@/lib/github"

export const runtime = "nodejs"

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const releaseId = Number(params.get("releaseId"))
  const assetId = Number(params.get("assetId"))
  const source = params.get("source")

  if (
    !Number.isSafeInteger(releaseId) ||
    releaseId <= 0 ||
    !Number.isSafeInteger(assetId) ||
    assetId <= 0 ||
    (source !== "china" && source !== "china2")
  ) {
    return Response.json({ error: "无效的下载参数。" }, { status: 400 })
  }

  try {
    const release = await getRelease(getRepository(), releaseId)
    const asset = release.assets.find(
      (item) => item.id === assetId && item.name.toLowerCase().endsWith(".ipa")
    )
    if (!asset || !isTrustedReleaseUrl(asset.browser_download_url)) {
      return Response.json(
        { error: "找不到可信的 IPA Release 资源。" },
        { status: 404 }
      )
    }

    const proxyBase =
      source === "china2"
        ? "https://gh-proxy.com/"
        : (process.env.CHINA_PROXY_BASE_URL ?? "https://shturl.cc/")
    const normalizedBase = proxyBase.endsWith("/") ? proxyBase : `${proxyBase}/`
    const proxyUrl = `${normalizedBase}${asset.browser_download_url}`
    return Response.redirect(proxyUrl, 307)
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "生成代理下载链接失败",
      },
      { status: 502 }
    )
  }
}
