import { generatePersonalizedRoadmap } from './learningPlanGenerator';
import { generateDailyPlan, generateWeeklyPlan } from './dailyTaskGenerator';

export const buildLearningEngine = (unifiedProfile) => {
    const roadmap = generatePersonalizedRoadmap(unifiedProfile);
    const dailyPlan = generateDailyPlan(unifiedProfile, roadmap);
    const weeklyPlan = generateWeeklyPlan(unifiedProfile, roadmap);

    // Identify current focus from roadmap
    const currentFocusNode = roadmap.find(n => n.priority === 'HIGH' || n.category === 'CURRENT SKILLS') || roadmap[0];

    return {
        roadmap,
        dailyPlan,
        weeklyPlan,
        currentFocus: currentFocusNode.title
    };
};
