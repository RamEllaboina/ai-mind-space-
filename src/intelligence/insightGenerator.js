export const generateInsights = (devProfile, dsaProfile, strengths, gaps) => {
    const insights = [];
    const hasGithub = devProfile && devProfile.projects;
    const hasLeetcode = dsaProfile && dsaProfile.topics;

    // Insight 1: Cross-source
    if (hasGithub && hasLeetcode) {
        const topLanguage = strengths.find(s => s.source === 'github')?.name;
        if (topLanguage) {
            insights.push({
                title: "DEVELOPMENT SECTOR",
                content: `${topLanguage} is consistently represented across your development projects and problem-solving activity.`,
                targetNode: topLanguage,
                category: "cross"
            });
        }
    }

    // Insight 2: GitHub specific
    if (hasGithub) {
        const aiProjects = devProfile.projects.filter(p => p.category === 'AI / ML').length;
        if (aiProjects > 1) {
            if (hasLeetcode && (!dsaProfile.topics || dsaProfile.topics.length < 3)) {
                insights.push({
                    title: "AI / ML PATHWAY",
                    content: `Your development activity shows strong interest in AI/ML projects. Increasing structured algorithmic problem-solving could complement this analytical work.`,
                    targetNode: "Machine Learning",
                    category: "github"
                });
            } else {
                insights.push({
                    title: "AI DOMINANCE",
                    content: `Your public repositories demonstrate a high concentration of Artificial Intelligence and Machine Learning implementations.`,
                    targetNode: "Machine Learning",
                    category: "github"
                });
            }
        }
    }

    // Insight 3: Leetcode specific
    if (hasLeetcode && dsaProfile.topics && dsaProfile.topics.length > 0) {
        const topDSA1 = dsaProfile.topics[0]?.name;
        const topDSA2 = dsaProfile.topics[1]?.name;
        if (topDSA1 && topDSA2) {
            insights.push({
                title: "PROBLEM SOLVING",
                content: `${topDSA1} and ${topDSA2} are your most active algorithmic problem areas.`,
                targetNode: topDSA1,
                category: "leetcode"
            });
        }
    }

    // Insight 4: Next step / Gaps
    if (gaps && gaps.length > 0) {
        const gap = gaps[0];
        insights.push({
            title: "NEXT STEP",
            content: `Explore ${gap.name} to systematically expand your current knowledge coverage.`,
            targetNode: gap.name,
            category: "recommendation"
        });
    }

    return insights;
};
