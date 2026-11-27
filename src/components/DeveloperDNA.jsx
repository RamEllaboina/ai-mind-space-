import React from 'react';
import { Network, GitBranch, Brain } from 'lucide-react';

const DeveloperDNA = ({ data, onClose }) => {
    if (!data) return null;

    const hasGithub = !!data.github;
    const hasLeetcode = !!data.leetcode;

    // Github stats
    let topSkills = [];
    let topCategories = [];
    if (hasGithub) {
        topSkills = data.github.languages?.slice(0, 3) || [];
        const categoryCount = {};
        (data.github.projects || []).forEach(p => {
            if (p.category !== 'Other') {
                categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
            }
        });
        topCategories = Object.entries(categoryCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([name]) => name);
    }

    // Leetcode stats
    let topTopics = [];
    if (hasLeetcode) {
        topTopics = data.leetcode.topics?.slice(0, 4) || [];
    }

    // Insights synthesis
    let insight = data.intelligence?.summary || data.summary || '';

    return (
        <div className="fixed bottom-6 left-6 z-40">
            <div className={`glass-panel p-6 ${hasGithub && hasLeetcode ? 'w-[500px]' : 'w-80'} relative overflow-hidden`}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                >
                    ✕
                </button>
                <div className="flex items-center gap-2 mb-2">
                    <Brain size={16} className="text-cyan-400" />
                    <div className="text-xs uppercase tracking-widest text-cyan-500">Your Developer DNA</div>
                </div>
                <h3 className="text-lg font-bold text-white tracking-wider mb-4">@{data.profile?.username}</h3>

                <div className={`flex ${hasGithub && hasLeetcode ? 'gap-6' : 'flex-col'}`}>
                    {/* GITHUB PANEL */}
                    {hasGithub && (
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-400 mb-3 pb-2 border-b border-white/10">
                                <GitBranch size={14} /> Development
                            </div>

                            <div className="text-sm font-light text-gray-300 mb-3">
                                <span className="text-cyan-400 font-medium">{data.profile?.repositories}</span> Public Repositories
                            </div>

                            <div className="mb-3">
                                <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5">Primary Tech</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {topSkills.map(s => (
                                        <span key={s.name} className="px-2 py-1 bg-cyan-900/30 border border-cyan-500/30 text-cyan-300 text-[10px] rounded">
                                            {s.name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {topCategories.length > 0 && (
                                <div className="mb-2">
                                    <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5">Top Activity</div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {topCategories.map(c => (
                                            <span key={c} className="px-2 py-1 bg-fuchsia-900/30 border border-fuchsia-500/30 text-fuchsia-300 text-[10px] rounded">
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* LEETCODE PANEL */}
                    {hasLeetcode && (
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#ffa116] mb-3 pb-2 border-b border-white/10">
                                <Network size={14} /> Problem Solving
                            </div>

                            <div className="text-sm font-light text-gray-300 mb-3">
                                <span className="text-[#ffa116] font-medium">{data.leetcode.totalSolved}</span> Problems Solved
                            </div>

                            <div className="flex gap-2 mb-3">
                                <div className="flex flex-col flex-1">
                                    <div className="text-[10px] text-green-400">Easy ({data.leetcode.easy})</div>
                                    <div className="w-full bg-white/5 h-1 rounded"><div className="bg-green-400 h-full rounded" style={{ width: `${Math.min(100, (data.leetcode.easy / 150) * 100)}%` }}></div></div>
                                </div>
                                <div className="flex flex-col flex-1">
                                    <div className="text-[10px] text-yellow-400">Med ({data.leetcode.medium})</div>
                                    <div className="w-full bg-white/5 h-1 rounded"><div className="bg-yellow-400 h-full rounded" style={{ width: `${Math.min(100, (data.leetcode.medium / 100) * 100)}%` }}></div></div>
                                </div>
                                <div className="flex flex-col flex-1">
                                    <div className="text-[10px] text-red-500">Hard ({data.leetcode.hard})</div>
                                    <div className="w-full bg-white/5 h-1 rounded"><div className="bg-red-500 h-full rounded" style={{ width: `${Math.min(100, (data.leetcode.hard / 50) * 100)}%` }}></div></div>
                                </div>
                            </div>

                            <div className="mb-2">
                                <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5">Strong Activity</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {topTopics.map(t => (
                                        <span key={t.name} className="px-2 py-1 bg-[#ffa116]/20 border border-[#ffa116]/30 text-[#ffa116] text-[10px] rounded">
                                            {t.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {data.intelligence?.dnaScores && (
                    <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-2">
                        {data.intelligence.dnaScores.map(score => (
                            <div key={score.label} className="w-full">
                                <div className="flex justify-between text-[10px] text-gray-400 mb-1 tracking-widest uppercase">
                                    <span>{score.label}</span>
                                    <span className="text-cyan-400">{Math.round(score.score)}</span>
                                </div>
                                <div className="w-full bg-white/5 h-1 rounded"><div className="bg-cyan-500 h-full rounded" style={{ width: `${score.score}%` }}></div></div>
                            </div>
                        ))}
                    </div>
                )}

                {insight && (
                    <div className="mt-4 pt-3 border-t border-white/5">
                        <div className="text-[10px] font-bold text-fuchsia-400 mb-1 tracking-widest uppercase">AI GENERATED SUMMARY</div>
                        <div className="text-xs text-gray-300 italic leading-relaxed">
                            "{insight}"
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeveloperDNA;
