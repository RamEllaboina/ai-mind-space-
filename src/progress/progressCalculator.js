export const getLevelTitle = (level) => {
    switch (level) {
        case 1: return 'Beginner';
        case 2: return 'Explorer';
        case 3: return 'Builder';
        case 4: return 'Problem Solver';
        case 5: return 'AI Developer';
        case 6: return 'Advanced Developer';
        default: return 'Beginner';
    }
};

export const calculateRoadmapProgress = (completedTopics, totalNodes) => {
    if (!totalNodes) return 0;
    return Math.floor((completedTopics.length / totalNodes) * 100);
};
