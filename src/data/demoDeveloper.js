export const demoDeveloperData = {
    profile: {
        username: "demo_ai_dev",
        name: "Alex Interactive",
        avatar: "https://avatars.githubusercontent.com/u/9919?s=200&v=4",
        bio: "AI Engineer & Web Developer building the future.",
        repositories: 24,
        followers: 128,
        following: 42,
        profileUrl: "https://github.com"
    },
    github: {
        languages: [
            { name: "Python", percentage: 56 },
            { name: "JavaScript", percentage: 28 },
            { name: "Java", percentage: 16 }
        ],
        skills: [
            { name: "Python", category: "Programming", score: 87, repositories: 8 },
            { name: "JavaScript", category: "Programming", score: 65, repositories: 5 },
            { name: "React", category: "Web Development", score: 50, repositories: 4 },
            { name: "Machine Learning", category: "AI / ML", score: 75, repositories: 3 },
            { name: "Node.js", category: "Backend", score: 60, repositories: 3 },
            { name: "Deep Learning", category: "AI / ML", score: 40, repositories: 1 },
            { name: "TypeScript", category: "Programming", score: 35, repositories: 2 }
        ],
        projects: [
            {
                name: "Smart Stock AI", description: "Real-time stock prediction using LSTMs and sentiment analysis.",
                language: "Python", category: "AI / ML", confidence: 0.95,
                stars: 120, forks: 45, url: "https://github.com", updatedAt: "2023-10-01"
            },
            {
                name: "Portfolio Tracker", description: "Web based tracker for cryptocurrency.",
                language: "JavaScript", category: "Web Development", confidence: 0.85,
                stars: 10, forks: 2, url: "https://github.com", updatedAt: "2023-09-15"
            },
            {
                name: "Career Compass AI", description: "Personalized career trajectory and skill gap analysis.",
                language: "Python", category: "AI / ML", confidence: 0.9,
                stars: 45, forks: 12, url: "https://github.com", updatedAt: "2023-11-20"
            },
            {
                name: "Autonomous Learning Agent", description: "An agent that searches, reads, and summarizes docs automatically.",
                language: "Python", category: "AI / ML", confidence: 0.98,
                stars: 300, forks: 50, url: "https://github.com", updatedAt: "2024-01-05"
            }
        ]
    },
    leetcode: {
        totalSolved: 217,
        easy: 120,
        medium: 85,
        hard: 12,
        topics: [
            { name: "Arrays", score: 85, easy: 40, medium: 40, hard: 5 },
            { name: "Hash Table", score: 72, easy: 30, medium: 35, hard: 7 },
            { name: "Two Pointers", score: 61, easy: 20, medium: 31, hard: 10 },
            { name: "Binary Search", score: 54, easy: 14, medium: 35, hard: 5 },
            { name: "Trees", score: 38, easy: 10, medium: 20, hard: 8 },
            { name: "Graphs", score: 17, easy: 2, medium: 10, hard: 5 },
            { name: "Dynamic Programming", score: 9, easy: 1, medium: 5, hard: 3 }
        ],
        strengths: [
            { name: "Arrays", reason: "Arrays appear frequently among your solved problems." },
            { name: "Hash Table", reason: "Hash Table appears frequently among your solved problems." },
            { name: "Two Pointers", reason: "Two Pointers appears frequently among your solved problems." }
        ],
        lowActivityTopics: ["Dynamic Programming", "Graphs", "Tries", "Union Find"],
        roadmap: [
            { name: "Arrays", completed: true },
            { name: "Hash Table", completed: true },
            { name: "Two Pointers", completed: true },
            { name: "Sliding Window", completed: false },
            { name: "Binary Search", completed: false },
            { name: "Trees", completed: false },
            { name: "Graphs", completed: false },
            { name: "Dynamic Programming", completed: false }
        ]
    },
    summary: "Python appears frequently in your GitHub repositories, while your LeetCode activity shows consistent problem-solving practice.",
    source: "combined"
};
