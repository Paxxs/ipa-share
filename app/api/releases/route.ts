import { getReleaseMetadata, getRepository, listReleases } from "@/lib/github"

export const runtime = "nodejs"

export async function GET() {
  try {
    const repository = getRepository()
    const releases = await listReleases(repository)
    const releaseItems = await Promise.all(
      releases.map(async (release) => {
        const ipaAssets = release.assets.filter((asset) =>
          asset.name.toLowerCase().endsWith(".ipa")
        )
        const metadata = await getReleaseMetadata(release)
        return ipaAssets.map((asset) => {
          const app = metadata?.find((item) => item.assetName === asset.name)
          return {
            assetId: asset.id,
            assetName: asset.name,
            downloadUrl: asset.browser_download_url,
            size: asset.size,
            releaseId: release.id,
            releaseName: release.name || release.tag_name,
            tagName: release.tag_name,
            publishedAt: release.published_at || new Date().toISOString(),
            body: release.body || "",
            bundleId: app?.bundleId ?? null,
            version: app?.version ?? null,
            displayName: app?.displayName ?? null,
            metadataReady: Boolean(app),
          }
        })
      })
    )
    const items = releaseItems.flat()

    return Response.json(
      { repository, items },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    )
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "读取 GitHub Releases 失败",
      },
      { status: 502 }
    )
  }
}
