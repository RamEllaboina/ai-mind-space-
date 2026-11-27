const BASE_URL = 'https://api.github.com';

export const getGithubProfile = async (username) => {
    const res = await fetch(`${BASE_URL}/users/${username}`);
    if (res.status === 403) throw new Error('GitHub API rate limit reached. Try again later or use Demo Mode.');
    if (!res.ok) throw new Error(res.status === 404 ? 'GitHub profile not found. Please check the username.' : 'GitHub API error');
    return res.json();
};

export const getGithubRepositories = async (username) => {
    const res = await fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=pushed`);
    if (res.status === 403) throw new Error('GitHub API rate limit reached. Try again later or use Demo Mode.');
    if (!res.ok) throw new Error('Failed to fetch repositories');
    return res.json();
};

export const getRepositoryLanguages = async (owner, repo) => {
    const res = await fetch(`${BASE_URL}/repos/${owner}/${repo}/languages`);
    if (!res.ok) return {};
    return res.json();
};
