import { determinePriority } from './learningPrioritizer';

// Define a standard DAG-like structure of topics (we can simplify to linear/categorical for now)
const DSA_TOPICS = [
    { title: "Arrays & Hashing", category: "FOUNDATION", prerequisite: "None", estimatedTime: "2-4 hours", dsaTopic: "Arrays" },
    { title: "Two Pointers", category: "FOUNDATION", prerequisite: "Arrays & Hashing", estimatedTime: "3-5 hours", dsaTopic: "Two Pointers" },
    { title: "Sliding Window", category: "CURRENT SKILLS", prerequisite: "Two Pointers", estimatedTime: "3-5 hours", dsaTopic: "Sliding Window" },
    { title: "Binary Search", category: "CURRENT SKILLS", prerequisite: "Arrays & Hashing", estimatedTime: "4-6 hours", dsaTopic: "Binary Search" },
    { title: "Trees", category: "NEXT SKILLS", prerequisite: "Binary Search", estimatedTime: "5-7 hours", dsaTopic: "Trees" },
    { title: "Graph Algorithms", category: "ADVANCED SKILLS", prerequisite: "BFS and DFS", estimatedTime: "4-6 hours", dsaTopic: "Graphs" },
    { title: "Dynamic Programming", category: "ADVANCED SKILLS", prerequisite: "Recursion & Memoization", estimatedTime: "8-10 hours", dsaTopic: "Dynamic Programming" }
];

export const generatePersonalizedRoadmap = (profile) => {
    return DSA_TOPICS.map(topic => {
        const priorityInfo = determinePriority(topic.dsaTopic, profile, "dsa");

        return {
            title: topic.title,
            category: topic.category,
            dsaTopic: topic.dsaTopic,
            priority: priorityInfo.level,
            reason: priorityInfo.reason,
            prerequisite: topic.prerequisite,
            estimatedTime: topic.estimatedTime,
            relatedGitHubSkills: profile.github?.skills?.slice(0, 2).map(s => s.name) || ["Python"],
            relatedLeetCodeTopics: [topic.dsaTopic]
        };
    });
};
