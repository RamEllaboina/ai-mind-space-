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

const targetUrl = `https://leetcode.com/graphql?query=${encodeURIComponent(query)}&variables=${encodeURIComponent(JSON.stringify({ username: 'lee215' }))}`;
const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;

async function test() {
    try {
        const res = await fetch(proxy);
        const data = await res.json();
        console.log(data);
    } catch (e) {
        console.error(e);
    }
}
test();
