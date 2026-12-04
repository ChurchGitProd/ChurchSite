/**
 * Commits a created or updated content file directly to the GitHub repository
 * when GITHUB_TOKEN is configured (for live production Tina Admin imports).
 */
export async function commitToGitHubIfConfigured(
  filePath: string,
  content: string,
  commitMessage: string
): Promise<boolean> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return false;

  const repo = process.env.GITHUB_REPOSITORY || 'ChurchGitProd/ChurchSite';
  const branch = process.env.NEXT_PUBLIC_TINA_BRANCH || 'main';
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;

  try {
    let sha: string | undefined;
    const checkRes = await fetch(`${apiUrl}?ref=${branch}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'Jesus-Loves-Ministry-CMS',
      },
    });

    if (checkRes.ok) {
      const existingData = await checkRes.json();
      sha = existingData.sha;
    }

    const body: Record<string, any> = {
      message: commitMessage,
      content: Buffer.from(content, 'utf8').toString('base64'),
      branch,
    };
    if (sha) {
      body.sha = sha;
    }

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
        'User-Agent': 'Jesus-Loves-Ministry-CMS',
      },
      body: JSON.stringify(body),
    });

    return putRes.ok;
  } catch {
    return false;
  }
}

export function slugifyContentName(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function cleanYamlString(str: string): string {
  return str.replace(/"/g, '\\"').replace(/\n/g, ' ').trim();
}
