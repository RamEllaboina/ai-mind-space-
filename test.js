const PROXY_URL = 'https://api.allorigins.win/get?url=';
async function run() {
    const username = 'lee215';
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
    const targetUrl = `https://leetcode.com/graphql?query=${encodeURIComponent(query)}&variables=${encodeURIComponent(JSON.stringify({ username }))}`;

    try {
        const proxyRes = await fetch(`${PROXY_URL}${encodeURIComponent(targetUrl)}`);

        if (proxyRes.ok) {
            const proxyData = await proxyRes.json();
            if (proxyData.contents) {
                const data = JSON.parse(proxyData.contents);
                console.log("Returned data inside proxy:", JSON.stringify(data, null, 2));
            }
        }
    } catch (e) {
        console.error(e);
    }
}
run();
