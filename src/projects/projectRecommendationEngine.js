import { PROJECT_IDEAS } from './projectIdeas';

export const recommendProjects = (profile) => {
    const { github, leetcode, areasToExplore } = profile;
    const recommendations = [];

    const hasPython = github?.skills?.some(s => s.name.toLowerCase() === 'python');
    const hasML = github?.skills?.some(s => s.name.toLowerCase() === 'machine learning');
    const hasReact = github?.skills?.some(s => s.name.toLowerCase() === 'react');
    const hasNode = github?.skills?.some(s => s.name.toLowerCase() === 'node.js');

    // Rule 1: Python + ML
    if (hasPython && hasML) {
        let idea = PROJECT_IDEAS.find(p => p.title === "AI Prediction API");
        if (idea) recommendations.push(idea);
        let idea2 = PROJECT_IDEAS.find(p => p.title === "Personal Developer Knowledge Assistant");
        if (idea2) recommendations.push(idea2);
    }

    // Rule 2: React + Node -> Algo Visualizer to boost DSA
    if (hasReact || hasNode) {
        let idea = PROJECT_IDEAS.find(p => p.title === "Algorithm Visualization Platform");
        if (idea) recommendations.push(idea);
    }

    // Rule 3: Missing Graph Algorithms
    const missingGraphs = areasToExplore?.some(a => a.name.toLowerCase() === 'graphs') ||
        (leetcode?.topics && !leetcode.topics.some(t => t.name.toLowerCase() === 'graphs'));
    if (missingGraphs) {
        let idea = PROJECT_IDEAS.find(p => p.title === "Network Visualization App");
        if (idea && !recommendations.includes(idea)) recommendations.push(idea);
    }

    // Fallbacks
    if (recommendations.length === 0) {
        recommendations.push(PROJECT_IDEAS[0]); // AI Prediction API
        recommendations.push(PROJECT_IDEAS[1]); // Algo Vis
    }

    // Deduplicate and limit to 3 recommendations
    return [...new Set(recommendations)].slice(0, 3).map(rec => ({
        ...rec,
        skillsUserHas: github?.skills?.map(s => s.name).filter(s => rec.skillsRequired.includes(s)) || [],
        skillsUserNeedsToLearn: rec.skillsRequired.filter(req => !(github?.skills?.map(s => s.name) || []).includes(req))
    }));
};
