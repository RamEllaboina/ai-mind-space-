import { getLeetcodeProfile, getLeetcodeSkills } from '../services/leetcodeService';

const standardizeTopics = (skillsData) => {
    let topicsMap = new Map();

    const extract = (category, difficulty) => {
        if (!category || !Array.isArray(category)) return;
        category.forEach(item => {
            if (item.tagName && item.problemsSolved) {
                if (!topicsMap.has(item.tagName)) {
                    topicsMap.set(item.tagName, { name: item.tagName, score: 0, easy: 0, medium: 0, hard: 0 });
                }
                let current = topicsMap.get(item.tagName);
                current.score += item.problemsSolved;
                current[difficulty] += item.problemsSolved;
            }
        });
    };

    let source = skillsData;
    if (skillsData.data && skillsData.data.matchedUser && skillsData.data.matchedUser.tagProblemCounts) {
        source = skillsData.data.matchedUser.tagProblemCounts;
    }

    extract(source.fundamental, 'easy');
    extract(source.intermediate, 'medium');
    extract(source.advanced, 'hard');

    let topics = Array.from(topicsMap.values());
    return topics.sort((a, b) => b.score - a.score);
};

const buildRoadmap = (topics) => {
    // Standard roadmap order
    const standardOrder = [
        "Arrays", "Hash Table", "String", "Two Pointers", "Sliding Window",
        "Binary Search", "Stack", "Linked List", "Trees", "Binary Tree", "Graphs",
        "DFS", "BFS", "Heap (Priority Queue)", "Greedy", "Backtracking", "Dynamic Programming", "Trie"
    ];

    const solvedTopicsSet = new Set(topics.map(t => t.name.toLowerCase()));
    const solvedTopicsMap = new Map();
    topics.forEach(t => solvedTopicsMap.set(t.name.toLowerCase(), t.score));

    const roadmap = [];

    // Check which ones are started
    standardOrder.forEach(t => {
        const id = t.toLowerCase();
        // Considered "completed" or "practiced" if score >= 3 for example
        const isCompleted = (solvedTopicsMap.get(id) || 0) >= 3;

        roadmap.push({
            name: t,
            completed: isCompleted
        });
    });

    return roadmap;
};

export const buildDSAProfile = async (username, onProgress) => {
    if (onProgress) onProgress("CONNECTING TO LEETCODE...");

    const profileData = await getLeetcodeProfile(username);
    if (profileData.errors && profileData.errors.length > 0) {
        throw new Error('LeetCode username not found.');
    }

    if (onProgress) onProgress("ANALYZING PROBLEM ACTIVITY...");

    let skillsData = {};
    let topics = [];
    try {
        if (onProgress) onProgress("ANALYZING TOPICS...");
        skillsData = await getLeetcodeSkills(username);
        topics = standardizeTopics(skillsData);
    } catch (e) {
        console.warn("Could not fetch detailed skill stats");
    }

    if (onProgress) onProgress("MAPPING DSA DNA...");

    const strengths = [];
    const lowActivityTopics = [];

    if (topics.length > 0) {
        // Top 3 are strengths
        topics.slice(0, 3).forEach(t => {
            strengths.push({
                name: t.name,
                reason: `${t.name} appears frequently among your solved problems.`
            });
        });

        // Bottom ones or missing from standard
        const knownHardTopics = ["Dynamic Programming", "Graphs", "Tries", "Union Find", "Backtracking"];
        const solvedSet = new Set(topics.map(t => t.name.toLowerCase()));

        knownHardTopics.forEach(t => {
            if (!solvedSet.has(t.toLowerCase()) || solvedTopics(t.toLowerCase(), topics) < 2) {
                lowActivityTopics.push(t);
            }
        });
    }

    const roadmap = buildRoadmap(topics);

    return {
        totalSolved: profileData.totalSolved || profileData.solvedProblem || 0,
        easy: profileData.easySolved || 0,
        medium: profileData.mediumSolved || 0,
        hard: profileData.hardSolved || 0,
        topics: topics,
        strengths: strengths,
        lowActivityTopics: lowActivityTopics,
        roadmap: roadmap
    };
};

function solvedTopics(topicStr, topicsArray) {
    const found = topicsArray.find(t => t.name.toLowerCase() === topicStr);
    return found ? found.score : 0;
}
