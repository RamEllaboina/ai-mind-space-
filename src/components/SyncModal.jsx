import React, { useState } from 'react';
import { demoDeveloperData } from '../data/demoDeveloper';
import { buildDeveloperProfile } from '../utils/githubAnalyzer';
import { buildDSAProfile } from '../utils/leetcodeAnalyzer';
import { GitBranch, Code2, Play, Cpu } from 'lucide-react';

const SyncModal = ({ onClose, onComplete }) => {
    const [githubUsername, setGithubUsername] = useState('');
    const [leetcodeUsername, setLeetcodeUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState('');
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!githubUsername.trim() || !leetcodeUsername.trim()) {
            setError('Please enter both GitHub and LeetCode usernames.');
            return;
        }
        setError('');
        setLoading(true);
        let ghData = null;
        let lcData = null;
        try {
            setProgress('Analyzing GitHub Profile...');
            ghData = await buildDeveloperProfile(githubUsername.trim(), (p) => setProgress(`GitHub: ${p}`));

            setProgress('Analyzing LeetCode Profile...');
            lcData = await buildDSAProfile(leetcodeUsername.trim(), (p) => setProgress(`LeetCode: ${p}`));

            setProgress('████████████████ 100%');
            setTimeout(() => {
                onComplete({ githubData: ghData, leetcodeData: lcData });
            }, 800);
        } catch (err) {
            setError(err.message || 'An error occurred during analysis.');
            setLoading(false);
            setProgress('');
        }
    };

    const handleDemo = () => {
        setLoading(true);
        setProgress('LOADING DEMO MODE...');
        setTimeout(() => {
            onComplete({ githubData: demoDeveloperData, leetcodeData: demoDeveloperData.leetcode });
        }, 800);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="glass-panel w-full max-w-md p-8 relative overflow-hidden text-center">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold tracking-widest text-indigo-400 mb-2 uppercase">Sync Intelligence</h2>
                <p className="text-sm text-gray-400 font-light mb-6">Connect GitHub & LeetCode to generate a unified 3D universe.</p>

                {!loading ? (
                    <div className="flex flex-col gap-4 text-left">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-cyan-500 mb-2 flex items-center gap-2"><GitBranch size={14} /> GitHub Username</label>
                            <input
                                type="text"
                                value={githubUsername}
                                onChange={(e) => setGithubUsername(e.target.value)}
                                placeholder="Enter GitHub username"
                                className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest text-[#ffa116] mb-2 mt-2 flex items-center gap-2"><Code2 size={14} /> LeetCode Username</label>
                            <input
                                type="text"
                                value={leetcodeUsername}
                                onChange={(e) => setLeetcodeUsername(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                                placeholder="Enter LeetCode username"
                                className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffa116]/50 transition-colors"
                            />
                        </div>

                        {error && <div className="text-red-400 text-sm">{error}</div>}

                        <div className="flex flex-col gap-3 mt-4">
                            <button
                                onClick={handleAnalyze}
                                className="w-full flex items-center justify-center gap-2 glow-button bg-indigo-900/40 border border-indigo-500/50 py-3 rounded-md text-indigo-400 font-semibold uppercase tracking-widest hover:bg-indigo-800/60 transition-all"
                            >
                                <Cpu size={18} /> Analyze Profiles
                            </button>
                            <button
                                onClick={handleDemo}
                                className="w-full flex items-center justify-center gap-2 glow-button bg-fuchsia-900/20 border border-fuchsia-500/30 py-3 rounded-md text-fuchsia-300 font-semibold uppercase tracking-widest hover:bg-fuchsia-900/40 transition-all"
                            >
                                <Play size={18} /> Try Demo
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8">
                        <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin mb-6"></div>
                        <div className="text-indigo-400 font-mono text-sm uppercase tracking-widest text-center h-12">
                            {progress}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SyncModal;
