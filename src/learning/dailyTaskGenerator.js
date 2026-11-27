export const generateDailyPlan = (profile, roadmap) => {
    const defaultTasks = [
        { id: 1, title: 'Learn BFS', duration: '30 min' },
        { id: 2, title: 'Solve 2 BFS problems', duration: '45 min' },
        { id: 3, title: 'Improve one GitHub project', duration: '60 min' },
        { id: 4, title: 'Read about Graph representation', duration: '20 min' }
    ];

    if (!roadmap || roadmap.length === 0) return defaultTasks;

    const highPriorityNode = roadmap.find(n => n.priority === 'HIGH') || roadmap[0];

    return [
        { id: 1, title: `Learn ${highPriorityNode.title}`, duration: '30 min' },
        { id: 2, title: `Solve 2 ${highPriorityNode.dsaTopic} problems`, duration: '45 min' },
        { id: 3, title: `Improve one GitHub project`, duration: '60 min' },
        { id: 4, title: `Read about ${highPriorityNode.title} concepts`, duration: '20 min' }
    ];
};

export const generateWeeklyPlan = (profile, roadmap) => {
    const days = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
    const plan = [];

    // simplified dynamic allocation
    const highPriorityNodes = roadmap?.filter(n => n.priority === 'HIGH') || [];
    const medPriorityNodes = roadmap?.filter(n => n.priority === 'MEDIUM') || [];

    const getTopicForDay = (index) => {
        if (index < 2 && highPriorityNodes[index]) return highPriorityNodes[index].title;
        if (index < 4 && medPriorityNodes[index - 2]) return medPriorityNodes[index - 2].title;
        if (index === 4) return "Practice Problems";
        if (index === 5) return "Build Mini Project";
        return "Review + Reflection";
    };

    days.forEach((day, i) => {
        plan.push({
            day,
            focus: getTopicForDay(i)
        });
    });

    return plan;
};
