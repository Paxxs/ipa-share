export type ReleaseAsset = {
  id: number
  name: string
  size: number
  browser_download_url: string
}

export type GithubRelease = {
  id: number
  name: string | null
  tag_name: string
  published_at: string | null
  body: string | null
  assets: ReleaseAsset[]
}

export type IpaMetadata = {
  assetName: string
  bundleId: string
  version: string
  displayName: string
}

export type IpaShareMetadata = {
  items: IpaMetadata[]
}

export function getRepository() {
  const repository = process.env.GITHUB_REPOSITORY ?? "Paxxs/ipa-share"
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository)) {
    throw new Error("GITHUB_REPOSITORY must use owner/repository format")
  }
  return repository
}

export async function githubFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const token = process.env.GITHUB_TOKEN
  const response = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
    next: { revalidate: 300 },
  })

  if (!response.ok) {
    const detail =
      response.status === 404
        ? "仓库或 Releases 不存在，或仓库为私有且未配置 GITHUB_TOKEN。"
        : `GitHub API 返回 ${response.status}。`
    throw new Error(detail)
  }

  return response.json() as Promise<T>
}

export async function listReleases(repository = getRepository()) {
  const [owner, name] = repository.split("/")
  const releases: GithubRelease[] = []

  for (let page = 1; page <= 10; page += 1) {
    const batch = await githubFetch<GithubRelease[]>(
      `/repos/${owner}/${name}/releases?per_page=100&page=${page}`
    )
    releases.push(...batch)
    if (batch.length < 100) break
  }

  return releases
}

export async function getRelease(repository: string, releaseId: number) {
  const [owner, name] = repository.split("/")
  return githubFetch<GithubRelease>(
    `/repos/${owner}/${name}/releases/${releaseId}`
  )
}

export async function getReleaseMetadata(release: GithubRelease) {
  const asset = release.assets.find(
    (item) => item.name === "ipa-share-metadata.json"
  )
  if (!asset) return null

  const response = await fetch(asset.browser_download_url, {
    next: { revalidate: 300 },
  })
  if (!response.ok) return null

  try {
    const metadata = (await response.json()) as IpaShareMetadata
    return Array.isArray(metadata.items) ? metadata.items : null
  } catch {
    return null
  }
}

export function isTrustedReleaseUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "https:" && url.hostname === "github.com"
  } catch {
    return false
  }
}

export function xmlEscape(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    }
    return entities[character]
  })
}
