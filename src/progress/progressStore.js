export const loadProgress = () => {
    try {
        const saved = localStorage.getItem('ai_mindspace_progress');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error("Error loading progress from local storage", e);
    }
    return {
        completedTopics: [],
        completedTasks: [],
        completedProjects: [],
        roadmapProgress: 0,
        xp: 0,
        level: 1
    };
};

export const saveProgress = (progress) => {
    try {
        localStorage.setItem('ai_mindspace_progress', JSON.stringify(progress));
    } catch (e) {
        console.error("Error saving progress to local storage", e);
    }
};

export const addXP = (currentProgress, actionType) => {
    const XP_MAP = {
        'solve_dsa': 10,
        'complete_task': 20,
        'complete_roadmap_node': 50,
        'complete_project': 100
    };
    const gained = XP_MAP[actionType] || 0;
    const newXP = (currentProgress.xp || 0) + gained;

    let newLevel = 1;
    if (newXP >= 1500) newLevel = 6;
    else if (newXP >= 1000) newLevel = 5;
    else if (newXP >= 600) newLevel = 4;
    else if (newXP >= 300) newLevel = 3;
    else if (newXP >= 100) newLevel = 2;

    return {
        ...currentProgress,
        xp: newXP,
        level: newLevel
    };
};
