import { getGithubProfile, getGithubRepositories, getRepositoryLanguages } from '../services/githubService';

const classifyProject = (repo) => {
    const text = `${repo.name} ${repo.description || ''} ${repo.topics?.join(' ') || ''}`.toLowerCase();

    if (text.includes('ml') || text.includes('ai') || text.includes('deep-learning') || text.includes('gpt') || text.includes('rag') || text.includes('llm') || text.includes('model') || text.includes('predict')) {
        return { category: 'AI / ML', confidence: 0.9 };
    }
    if (text.includes('react') || text.trim().includes('vue') || text.includes('frontend') || text.includes('css') || text.includes('ui')) {
        return { category: 'Frontend', confidence: 0.8 };
    }
    if (text.includes('node') || text.includes('api') || text.includes('backend') || text.includes('flask') || text.includes('django') || text.includes('fastapi') || text.includes('express')) {
        return { category: 'Backend', confidence: 0.8 };
    }
    if (text.includes('data') || text.includes('analysis') || text.includes('scraper')) {
        return { category: 'Data Science', confidence: 0.7 };
    }
    if (repo.language === 'JavaScript' || repo.language === 'TypeScript' || text.includes('web')) {
        return { category: 'Web Development', confidence: 0.6 };
    }

    return { category: 'Other', confidence: 0.5 };
};

const extractSkills = (repos, langTotals) => {
    const skillsMap = {};

    // Base skills on Language bytes
    let totalBytes = 0;
    Object.values(langTotals).forEach(v => totalBytes += v);

    Object.entries(langTotals).forEach(([lang, bytes]) => {
        skillsMap[lang] = {
            name: lang,
            category: 'Programming',
            score: Math.min(100, Math.round((bytes / totalBytes) * 100 * 3)), // Give relative boost but cap at 100
            repositories: 0
        };
    });

    repos.forEach(repo => {
        if (repo.language && skillsMap[repo.language]) {
            skillsMap[repo.language].repositories += 1;
        }

        const projectClass = classifyProject(repo);
        if (projectClass.category !== 'Other' && projectClass.category !== 'Web Development') {
            if (!skillsMap[projectClass.category]) {
                skillsMap[projectClass.category] = { name: projectClass.category, category: 'Domain', score: 0, repositories: 0 };
            }
            skillsMap[projectClass.category].repositories += 1;
            skillsMap[projectClass.category].score = Math.min(100, skillsMap[projectClass.category].score + 20);
        }
    });

    return Object.values(skillsMap).sort((a, b) => b.score - a.score);
};

export const buildDeveloperProfile = async (username, onProgress) => {
    if (onProgress) onProgress("FETCHING PROFILE...");

    const profileData = await getGithubProfile(username);

    if (onProgress) onProgress("FETCHING REPOSITORIES...");
    const reposData = await getGithubRepositories(username);

    const nonForks = reposData.filter(r => !r.fork);
    const topRepos = nonForks.slice(0, 15); // Limit so we don't spam api

    if (onProgress) onProgress("ANALYZING LANGUAGES...");
    const langTotals = {};
    for (const repo of topRepos) {
        try {
            const langs = await getRepositoryLanguages(username, repo.name);
            Object.entries(langs).forEach(([lang, bytes]) => {
                langTotals[lang] = (langTotals[lang] || 0) + bytes;
            });
        } catch (e) {
            console.warn("Failed to fetch languages for ", repo.name);
        }
    }

    if (onProgress) onProgress("MAPPING TECHNOLOGIES...");

    let totalBytes = 0;
    Object.values(langTotals).forEach(b => totalBytes += b);

    const languages = Object.entries(langTotals)
        .map(([name, bytes]) => ({ name, percentage: Math.round((bytes / totalBytes) * 100) }))
        .sort((a, b) => b.percentage - a.percentage);

    if (onProgress) onProgress("CLASSIFYING PROJECTS...");

    const projects = nonForks.map(repo => {
        const cls = classifyProject(repo);
        return {
            name: repo.name,
            description: repo.description || 'No description provided.',
            language: repo.language || 'Unknown',
            category: cls.category,
            confidence: cls.confidence,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            watchers: repo.watchers_count || 0,
            issues: repo.open_issues_count || 0,
            url: repo.html_url,
            createdAt: repo.created_at,
            updatedAt: repo.updated_at,
            topics: repo.topics || [],
            owner: repo.owner?.login
        };
    });

    const skills = extractSkills(nonForks, langTotals);

    const topLanguage = languages[0]?.name || 'various languages';
    const topCategory = projects.find(p => p.category !== 'Other')?.category || 'software';
    const summary = `Your public repositories show frequent use of ${topLanguage}. Active projects are frequently related to ${topCategory}.`;

    if (onProgress) onProgress("BUILDING YOUR MINDSPACE...");

    return {
        profile: {
            username: profileData.login,
            name: profileData.name || profileData.login,
            avatar: profileData.avatar_url,
            bio: profileData.bio || '',
            repositories: profileData.public_repos,
            followers: profileData.followers,
            following: profileData.following,
            profileUrl: profileData.html_url
        },
        languages,
        skills,
        projects,
        summary,
        source: 'github'
    };
};
