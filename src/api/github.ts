import { parseReleaseBody } from '../parser/releaseParser';
import type { GithubRelease, ReleaseParsed } from '../types';

const AWS_PROVIDER_REPO = 'hashicorp/terraform-provider-aws';

export async function fetchReleasesSince(since: Date): Promise<ReleaseParsed[]> {
  const url = new URL(`https://api.github.com/repos/${AWS_PROVIDER_REPO}/releases`);
  url.searchParams.set('per_page', '50');

  const res = await fetch(url.toString());

  if (!res.ok) {
    let message = `GitHub APIエラー: ${res.status}`;
    try {
      const data = await res.json();
      if (data?.message) message += ` — ${data.message}`;
    } catch (_) {}
    throw new Error(message);
  }

  const json = (await res.json()) as GithubRelease[];
  const cutoff = since.getTime();

  const filtered = json.filter((r) => r.published_at && new Date(r.published_at).getTime() >= cutoff);

  return filtered.map((r) => ({
    id: r.id,
    tag: r.tag_name,
    name: r.name ?? null,
    url: r.html_url,
    publishedAt: r.published_at,
    categories: parseReleaseBody(r.body ?? ''),
  }));
}
