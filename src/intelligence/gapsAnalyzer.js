export const analyzeGaps = (devProfile, dsaProfile) => {
    const gaps = [];

    // DSA Exploring Areas
    if (dsaProfile.topics) {
        const knownHardTopics = ["Dynamic Programming", "Graphs", "Tries", "Union Find", "Backtracking", "Trees"];
        const solvedMap = new Map();
        dsaProfile.topics.forEach(t => solvedMap.set(t.name.toLowerCase(), t.score));

        knownHardTopics.forEach(topic => {
            const score = solvedMap.get(topic.toLowerCase()) || 0;
            if (score <= 2) {
                gaps.push({
                    name: topic,
                    source: "leetcode",
                    reason: `Low LeetCode activity detected compared with other DSA topics.`
                });
            }
        });
    }

    // Dev Exploring Areas
    if (devProfile.skills) {
        const hasTesting = devProfile.skills.some(s => s.name.toLowerCase().includes('test') || s.name.toLowerCase() === 'jest');
        if (!hasTesting && (devProfile.projects && devProfile.projects.length > 2)) {
            gaps.push({
                name: "Testing Frameworks",
                source: "github",
                reason: `No dominant testing frameworks (e.g. Jest, PyTest) detected across your public repositories.`
            });
        }
    }

    return gaps;
};
