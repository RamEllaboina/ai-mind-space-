export const analyzeStrengths = (devProfile, dsaProfile) => {
    const strengths = [];

    // GitHub Strengths
    if (devProfile.skills) {
        const topSkills = [...devProfile.skills].sort((a, b) => b.score - a.score).slice(0, 3);
        topSkills.forEach(skill => {
            if (skill.score > 40) {
                strengths.push({
                    name: skill.name,
                    source: "github",
                    score: skill.score,
                    evidence: [
                        `Used across ${skill.repositories || 1} repositories`,
                        `High codebase volume mapped to this technology`
                    ]
                });
            }
        });

        // Check for category dominance
        const cats = {};
        (devProfile.projects || []).forEach(p => {
            cats[p.category] = (cats[p.category] || 0) + 1;
        });
        Object.entries(cats).forEach(([cat, count]) => {
            if (count >= 2 && cat !== 'Other') {
                strengths.push({
                    name: `${cat} Development`,
                    source: "github",
                    score: count * 20,
                    evidence: [
                        `Detected ${count} structured projects in this domain`
                    ]
                });
            }
        });
    }

    // LeetCode Strengths
    if (dsaProfile.topics) {
        const topTopics = [...dsaProfile.topics].sort((a, b) => b.score - a.score).slice(0, 3);
        topTopics.forEach(topic => {
            if (topic.score > 0) {
                strengths.push({
                    name: topic.name,
                    source: "leetcode",
                    score: topic.score,
                    evidence: [
                        `${topic.name} problems appear frequently among your solved challenges`,
                        `Consistent problem-solving activity observed`
                    ]
                });
            }
        });
    }

    return strengths.sort((a, b) => b.score - a.score);
};
