export const determinePriority = (topic, profile, type = "dsa") => {
    const { github, leetcode, areasToExplore } = profile;

    if (type === "dsa") {
        const lcTopic = leetcode?.topics?.find(t => t.name.toLowerCase() === topic.toLowerCase());
        if (lcTopic) {
            if (lcTopic.score < 25) {
                return { level: 'HIGH', reason: `Your LeetCode activity shows limited practice in ${topic}.` };
            } else if (lcTopic.score < 60) {
                return { level: 'MEDIUM', reason: `Needs more practice in ${topic} to build confidence.` };
            } else {
                return { level: 'LOW', reason: `Strong evidence of ${topic} knowledge in your profile.` };
            }
        }
    }

    // fallback mapping checking areasToExplore
    const isGap = areasToExplore?.some(area => area.name.toLowerCase() === topic.toLowerCase());
    if (isGap) {
        return {
            level: 'HIGH',
            reason: `Your profile indicates limited evidence in ${topic}. Good opportunity to improve.`
        };
    }

    // Checking github skills
    if (type === "tech") {
        const ghSkill = github?.skills?.find(s => s.name.toLowerCase() === topic.toLowerCase());
        if (ghSkill) {
            if (ghSkill.score > 70) {
                return { level: 'LOW', reason: `Strong GitHub usage of ${topic}.` };
            } else if (ghSkill.score > 30) {
                return { level: 'MEDIUM', reason: `You have some experience with ${topic}, but could improve.` };
            } else {
                return { level: 'HIGH', reason: `Low activity in ${topic} in your GitHub repositories.` };
            }
        }
    }

    return {
        level: 'MEDIUM',
        reason: `Recommended topic to build a well-rounded skill set.`
    };
};
