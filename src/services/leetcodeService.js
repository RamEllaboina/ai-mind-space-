const PROXY_URL = 'https://api.allorigins.win/get?url=';
const FAISAL_URL = 'https://leetcode-api-faisalshohag.vercel.app';
const ALFA_URL = 'https://alfa-leetcode-api.onrender.com';

export const getLeetcodeProfile = async (username) => {
    try {
        // Primary attempt: Faisal's API which is very reliable for basic stats
        const res = await fetch(`${FAISAL_URL}/${username}`);
        if (!res.ok) throw new Error('Primary API Failed');
        const data = await res.json();

        if (data.errors || data.totalSolved === undefined) {
            throw new Error('User not found');
        }
        return data; // Returns { totalSolved, easySolved, mediumSolved, hardSolved, ... }
    } catch (e) {
        // Fallback to Alfa if Faisal is down
        const res = await fetch(`${ALFA_URL}/${username}`);
        if (res.status === 403 || res.status === 429) {
            throw new Error('LeetCode API rate limit reached. Try again later or use Demo Mode.');
        }
        if (!res.ok) {
            throw new Error('LeetCode profile not found. Please check the username.');
        }
        return res.json();
    }
};

export const getLeetcodeSkills = async (username) => {
    // Attempt to use LeetCode GraphQL directly via CORS proxies for reliable skill tags
    const query = `
    query userPublicProfile($username: String!) {
        matchedUser(username: $username) {
            tagProblemCounts {
                advanced { tagName problemsSolved }
                intermediate { tagName problemsSolved }
                fundamental { tagName problemsSolved }
            }
        }
    }`;

    // Test multiple proxies since some block or go down
    const targetUrl = `https://leetcode.com/graphql?query=${encodeURIComponent(query)}&variables=${encodeURIComponent(JSON.stringify({ username }))}`;

    const proxies = [
        `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
        `${PROXY_URL}${encodeURIComponent(targetUrl)}` // allorigins get format
    ];

    for (const proxyUrl of proxies) {
        try {
            const proxyRes = await fetch(proxyUrl);
            if (proxyRes.ok) {
                // allorigins get format returns wrapped json
                if (proxyUrl.includes('api.allorigins.win/get')) {
                    const proxyData = await proxyRes.json();
                    if (proxyData.contents) {
                        return JSON.parse(proxyData.contents);
                    }
                } else {
                    return await proxyRes.json();
                }
            }
        } catch (e) {
            console.warn(`Proxy ${proxyUrl} failed, trying next...`);
        }
    }

    // Fallback if Proxies fail
    const res = await fetch(`${ALFA_URL}/${username}/skillStats`);
    if (!res.ok) {
        throw new Error('Failed to fetch LeetCode skills');
    }
    return res.json();
};
