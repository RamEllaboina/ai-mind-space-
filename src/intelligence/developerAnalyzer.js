import { analyzeStrengths } from './strengthsAnalyzer';
import { analyzeGaps } from './gapsAnalyzer';
import { generateInsights } from './insightGenerator';
import { buildLearningEngine } from '../learning/learningEngine';
import { recommendProjects } from '../projects/projectRecommendationEngine';
import { loadProgress } from '../progress/progressStore';

export const buildDeveloperIntelligence = (githubData, leetcodeData) => {
    // 1. Compile base profile data
    const devProfile = githubData || {};
    const dsaProfile = leetcodeData || {};

    // 2. Identify Strengths
    const strengths = analyzeStrengths(devProfile, dsaProfile);

    // 3. Identify Gaps/Areas to Explore
    const areasToExplore = analyzeGaps(devProfile, dsaProfile);

    // 4. Generate Insights
    const insights = generateInsights(devProfile, dsaProfile, strengths, areasToExplore);

    const unifiedProfile = {
        github: devProfile,
        leetcode: dsaProfile,
        strengths,
        areasToExplore,
        insights
    };

    // 5. Build Learning Engine & Progress
    const learningData = buildLearningEngine(unifiedProfile);
    const recommendedProjects = recommendProjects(unifiedProfile);
    const progress = loadProgress();

    // 6. Calculate Activity Scores for DNA Visualization
    let devScore = 0;
    if (devProfile.repositories) devScore = Math.min(100, devProfile.repositories * 5);
    else if (devProfile.projects) devScore = Math.min(100, devProfile.projects.length * 15);

    let probScore = 0;
    if (dsaProfile.totalSolved) probScore = Math.min(100, (dsaProfile.totalSolved / 200) * 100);

    let aiScore = 0;
    let webScore = 0;

    (devProfile.projects || []).forEach(p => {
        if (p.category === 'AI / ML') aiScore += 25;
        if (p.category === 'Web Development' || p.category === 'Frontend' || p.category === 'Backend') webScore += 20;
    });

    const dnaScores = [
        { label: "Development Activity", score: Math.min(100, devScore || 10) },
        { label: "Problem-Solving Activity", score: Math.min(100, probScore || 10) },
        { label: "AI / ML Activity", score: Math.min(100, aiScore || 5) },
        { label: "Web Development Activity", score: Math.min(100, webScore || 5) }
    ];

    // 7. General Developer Summary
    let topTech = strengths.filter(s => s.source === 'github').slice(0, 2).map(s => s.name).join(' and ');
    let summary = `Your developer profile lacks sufficient data.`;

    if (devProfile.projects && dsaProfile.topics) {
        summary = `Your public development activity shows strong experience with ${topTech || 'various programming technologies'}. Your Problem-Solving activity shows engagement with ${strengths.find(s => s.source === 'leetcode')?.name || 'Data Structures'}, while ${areasToExplore[0]?.name || 'advanced algorithms'} is an area for exploration. Suggested focus: Strengthen DSA fundamentals while continuing software development projects.`;
    } else if (devProfile.projects) {
        summary = `Your public development activity shows strong experience with ${topTech}. Consider connecting LeetCode to map your algorithmic problem-solving skills and generate a complete roadmap.`;
    } else if (dsaProfile.topics) {
        summary = `Your Problem-Solving activity highlights rapid engagement with ${strengths.find(s => s.source === 'leetcode')?.name || 'basic topics'}. Consider connecting GitHub to show how you apply these algorithmic skills in real-world projects.`;
    }

    return {
        developmentProfile: devProfile,
        problemSolvingProfile: dsaProfile,
        strengths,
        areasToExplore,
        insights,
        roadmap: learningData.roadmap, // override with personalized roadmap
        learningData,
        recommendedProjects,
        progress,
        dnaScores,
        summary
    };
};
