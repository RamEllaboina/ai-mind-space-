import React from 'react';
import DailyPlan from './DailyPlan';
import WeeklyPlan from './WeeklyPlan';
import { Target, Trophy, Flame, ChevronRight } from 'lucide-react';
import { getLevelTitle, calculateRoadmapProgress } from '../progress/progressCalculator';

const MissionControl = ({ data, onClose }) => {
    if (!data || !data.intelligence) return null;

    const { learningData, progress, recommendedProjects, leetcode } = data.intelligence;

    const roadmapProgress = calculateRoadmapProgress(
        progress.completedTopics,
        learningData?.roadmap?.length
    );

    const levelTitle = getLevelTitle(progress.level);
    const topProject = recommendedProjects?.[0];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="glass-panel w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 md:p-8 animate-fade-in relative border border-cyan-500/50 shadow-[0_0_50px_rgba(0,255,255,0.1)]">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-cyan-400 hover:text-cyan-200 transition-colors"
                >
                    ✕
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-cyan-400 tracking-widest uppercase mb-2" style={{ textShadow: "0 0 10px rgba(0, 255, 255, 0.5)" }}>
                        ╔══════════════════════════════╗
                        <br />
                        DEVELOPER MISSION
                        <br />
                        ╚══════════════════════════════╝
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-6">
                        <div className="bg-cyan-950/30 border border-cyan-800/50 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="text-sm font-semibold text-gray-400 flex items-center gap-2">
                                    <Target size={16} className="text-cyan-400" />
                                    CURRENT FOCUS
                                </p>
                                <p className="text-xl font-bold text-cyan-300 mt-1">{learningData?.currentFocus || "Foundation Skills"}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 mb-1">ROADMAP PROGRESS</p>
                                <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-600">
                                    <div className="h-full bg-cyan-500 shadow-[0_0_10px_#00ffff]" style={{ width: `${roadmapProgress}%` }}></div>
                                </div>
                            </div>
                        </div>

                        <DailyPlan dailyPlan={learningData?.dailyPlan || []} />
                        <WeeklyPlan weeklyPlan={learningData?.weeklyPlan || []} />
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#ffa116]/10 border border-[#ffa116]/30 p-4 rounded-lg text-center">
                                <Trophy className="mx-auto text-[#ffa116] mb-2" size={24} />
                                <p className="text-[#ffa116] text-2xl font-bold">{progress.xp} XP</p>
                                <p className="text-xs text-gray-400 uppercase">Level {progress.level}</p>
                            </div>
                            <div className="bg-fuchsia-900/20 border border-fuchsia-800/40 p-4 rounded-lg text-center">
                                <Flame className="mx-auto text-fuchsia-400 mb-2" size={24} />
                                <p className="text-fuchsia-300 font-bold">{levelTitle}</p>
                                <p className="text-xs text-gray-400 uppercase">Rank</p>
                            </div>
                        </div>

                        <div className="glass-panel p-4">
                            <h3 className="text-fuchsia-400 font-bold mb-2 tracking-wider flex items-center gap-2">
                                <ChevronRight size={18} /> NEXT PROJECT MILESTONE
                            </h3>
                            {topProject ? (
                                <div className="mt-4">
                                    <h4 className="text-lg font-bold text-gray-200">{topProject.title}</h4>
                                    <p className="text-sm text-gray-400 mt-1">{topProject.whyRecommended}</p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {topProject.suggestedTech?.map((tech, idx) => (
                                            <span key={idx} className="bg-cyan-900/40 text-cyan-300 text-xs px-2 py-1 rounded border border-cyan-800">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <button className="mt-4 w-full glow-button bg-fuchsia-900/30 border border-fuchsia-500/50 py-2 rounded text-fuchsia-300 font-semibold tracking-wider hover:bg-fuchsia-800/40 transition-colors cursor-not-allowed">
                                        START PROJECT (+100 XP)
                                    </button>
                                </div>
                            ) : (
                                <p className="text-gray-400">Keep learning to unlock your next project milestone.</p>
                            )}
                        </div>

                        <div className="glass-panel p-4">
                            <h3 className="text-cyan-400 font-bold mb-2 tracking-wider flex items-center gap-2">
                                <ChevronRight size={18} /> DSA PROGRESS
                            </h3>
                            <p className="text-sm text-gray-300">
                                Total Solved: <span className="text-cyan-300">{leetcode?.totalSolved || 0}</span>
                            </p>
                            <p className="text-xs text-gray-400 mt-1">Keep solving problems on LeetCode to boost your rank!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MissionControl;
