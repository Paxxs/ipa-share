import {
  getRelease,
  getReleaseMetadata,
  getRepository,
  isTrustedReleaseUrl,
  xmlEscape,
} from "@/lib/github"

export const runtime = "nodejs"

type RouteContext = { params: Promise<{ releaseId: string }> }

export async function GET(request: Request, context: RouteContext) {
  const { releaseId: releaseIdValue } = await context.params
  const releaseId = Number(releaseIdValue)
  const requestUrl = new URL(request.url)
  const assetId = Number(requestUrl.searchParams.get("assetId"))
  const source = requestUrl.searchParams.get("source") ?? "global"

  if (
    !Number.isSafeInteger(releaseId) ||
    releaseId <= 0 ||
    !Number.isSafeInteger(assetId) ||
    assetId <= 0 ||
    !["global", "china", "china2"].includes(source)
  ) {
    return Response.json(
      { error: "无效的 Release 或 IPA 资源 ID。" },
      { status: 400 }
    )
  }

  try {
    const repository = getRepository()
    const release = await getRelease(repository, releaseId)
    const asset = release.assets.find(
      (item) => item.id === assetId && item.name.toLowerCase().endsWith(".ipa")
    )
    if (!asset || !isTrustedReleaseUrl(asset.browser_download_url)) {
      return Response.json(
        { error: "找不到可信的 IPA Release 资源。" },
        { status: 404 }
      )
    }

    const metadata = await getReleaseMetadata(release)
    const app = metadata?.find((item) => item.assetName === asset.name)
    if (!app?.bundleId || !app.version) {
      return Response.json(
        { error: "尚未解析 IPA 信息，请确认 Release 工作流已完成。" },
        { status: 409 }
      )
    }

    const title = xmlEscape(app.displayName || release.name || release.tag_name)
    const bundleId = xmlEscape(app.bundleId)
    const version = xmlEscape(app.version)
    const proxyBase =
      source === "china2"
        ? "https://gh-proxy.com/"
        : source === "china"
          ? (process.env.CHINA_PROXY_BASE_URL ?? "https://shturl.cc/")
          : null
    const normalizedProxyBase = proxyBase
      ? proxyBase.endsWith("/")
        ? proxyBase
        : `${proxyBase}/`
      : null
    const ipaUrl = xmlEscape(
      normalizedProxyBase
        ? `${normalizedProxyBase}${asset.browser_download_url}`
        : asset.browser_download_url
    )
    const manifest = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>items</key><array><dict><key>assets</key><array><dict><key>kind</key><string>software-package</string><key>url</key><string>${ipaUrl}</string></dict></array><key>metadata</key><dict><key>bundle-identifier</key><string>${bundleId}</string><key>bundle-version</key><string>${version}</string><key>kind</key><string>software</string><key>title</key><string>${title}</string></dict></dict></array></dict></plist>`

    return new Response(manifest, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        "Content-Disposition": `inline; filename="${asset.name.replace(/[^\w.-]/g, "_")}.plist"`,
      },
    })
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "生成安装清单失败",
      },
      { status: 502 }
    )
  }
}
