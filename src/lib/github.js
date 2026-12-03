const CACHE_KEY = 'kwp-github-repos:v3:selected';

// Exact 6 repositories requested for the GitHub section
export const FEATURED_GITHUB_REPOS = [
  {
    owner: 'rkSp4',
    repo: 'CapStoneGame',
    displayName: 'PAWPAW',
    fallbackDescription: 'RPG Pixel Game built in Java.',
    fallbackLanguage: 'Java',
    url: 'https://github.com/rkSp4/CapStoneGame',
  },
  {
    owner: 'keintwarren-nix',
    repo: 'Capstone-G1',
    displayName: 'Princess Clash',
    fallbackDescription: '2D Fighting Game built in Java.',
    fallbackLanguage: 'Java',
    url: 'https://github.com/keintwarren-nix/Capstone-G1',
  },
  {
    owner: 'keintwarren-nix',
    repo: 'IT342-Poliquit-AquaHaven',
    displayName: 'AquaHaven',
    fallbackDescription: 'Aquatic online petshop e-commerce platform.',
    fallbackLanguage: 'JavaScript',
    url: 'https://github.com/keintwarren-nix/IT342-Poliquit-AquaHaven',
  },
  {
    owner: 'lemoninnit',
    repo: 'CipherQuest',
    displayName: 'CipherQuest',
    fallbackDescription: 'Gamified e-learning platform for data encryption and decryption.',
    fallbackLanguage: 'JavaScript',
    url: 'https://github.com/lemoninnit/CipherQuest',
  },
  {
    owner: 'lunaria20',
    repo: 'smart-trav-plan',
    displayName: 'Smart Trav Plan',
    fallbackDescription: 'Smart travel planner for exploring Mactan, Lapu-Lapu City.',
    fallbackLanguage: 'JavaScript',
    url: 'https://github.com/lunaria20/smart-trav-plan',
  },
  {
    owner: 'KeintWarren',
    repo: 'PhotoFlex',
    displayName: 'PhotoFlex',
    fallbackDescription: 'Personal moodboard site for posting, liking, commenting, and pinning stickers/GIFs.',
    fallbackLanguage: 'JavaScript',
    url: 'https://github.com/KeintWarren/PhotoFlex',
  },
];

// Fetch live metadata for each of the 6 repositories and cache in this browser tab
export async function fetchGithubRepos() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { repos: parsed, status: 'ok', fromCache: true };
      }
    }
  } catch {
    // Skip cache if sessionStorage is blocked
  }

  const results = await Promise.allSettled(
    FEATURED_GITHUB_REPOS.map(async (item) => {
      const response = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(item.owner)}/${encodeURIComponent(item.repo)}`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      return {
        id: data.id || `${item.owner}/${item.repo}`,
        name: item.displayName,
        repoSlug: `${item.owner}/${item.repo}`,
        description: data.description || item.fallbackDescription,
        language: data.language || item.fallbackLanguage,
        stars: data.stargazers_count ?? 0,
        forks: data.forks_count ?? 0,
        url: data.html_url || item.url,
        updatedAt: data.updated_at || null,
      };
    })
  );

  const repos = results.map((res, index) => {
    const fallback = FEATURED_GITHUB_REPOS[index];
    if (res.status === 'fulfilled') {
      return res.value;
    }
    return {
      id: `${fallback.owner}/${fallback.repo}`,
      name: fallback.displayName,
      repoSlug: `${fallback.owner}/${fallback.repo}`,
      description: fallback.fallbackDescription,
      language: fallback.fallbackLanguage,
      stars: 0,
      forks: 0,
      url: fallback.url,
      updatedAt: null,
    };
  });

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos));
  } catch {
    // Ignore storage quota issues
  }

  return { repos, status: 'ok', fromCache: false };
}
