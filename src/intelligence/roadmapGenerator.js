export const generateRoadmap = (devProfile, dsaProfile, strengths, gaps) => {
    const roadmap = [];

    // Core tech completed
    const topTech = strengths.find(s => s.source === 'github');
    if (topTech) {
        roadmap.push({
            topic: topTech.name,
            priority: "low",
            reason: "Strong current activity",
            prerequisite: [],
            source: "github",
            completed: true
        });
    }

    // Top Category completed
    const domCategory = strengths.find(s => s.name.includes('Development') || s.name.includes('AI / ML'));
    if (domCategory) {
        roadmap.push({
            topic: domCategory.name,
            priority: "low",
            reason: "Strong project history",
            prerequisite: topTech ? [topTech.name] : [],
            source: "github",
            completed: true
        });
    }

    // Insert top completed DSA
    const topDSA = strengths.find(s => s.source === 'leetcode');
    if (topDSA) {
        roadmap.push({
            topic: topDSA.name,
            priority: "low",
            reason: "Strong LeetCode activity",
            prerequisite: [],
            source: "leetcode",
            completed: true
        });
    } else {
        roadmap.push({
            topic: "DSA Foundations",
            priority: "medium",
            reason: "No problem-solving activity detected",
            prerequisite: [],
            source: "leetcode",
            completed: false
        });
    }

    // Add gaps as recommended steps
    gaps.forEach((gap, index) => {
        let prereq = [];
        if (index > 0) prereq.push(gaps[index - 1].name);
        else if (topDSA) prereq.push(topDSA.name);

        roadmap.push({
            topic: gap.name,
            priority: "high",
            reason: gap.reason,
            prerequisite: prereq,
            source: gap.source,
            completed: false
        });
    });

    // Final generic capstone step
    roadmap.push({
        topic: "Production AI Systems / Architecture",
        priority: "medium",
        reason: "Logical evolution of your current skillset.",
        prerequisite: gaps.length > 0 ? [gaps[gaps.length - 1].name] : [],
        source: "generic",
        completed: false
    });

    return roadmap;
};
