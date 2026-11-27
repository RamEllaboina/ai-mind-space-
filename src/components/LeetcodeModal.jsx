import React, { useState } from 'react';
import { demoDeveloperData } from '../data/demoDeveloper';
import { buildDSAProfile } from '../utils/leetcodeAnalyzer';
import { Code2, Play } from 'lucide-react';

const LeetcodeModal = ({ onClose, onComplete }) => {
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState('');
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!username.trim()) {
            setError('Please enter a LeetCode username.');
            return;
        }
        setError('');
        setLoading(true);
        try {
            const dsaData = await buildDSAProfile(username.trim(), setProgress);
            setProgress('████████████████ 100%');
            setTimeout(() => {
                onComplete(dsaData);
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
            onComplete(demoDeveloperData.leetcode);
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

                <h2 className="text-2xl font-bold tracking-widest text-[#ffa116] mb-2 uppercase">Discover Your DSA DNA</h2>
                <p className="text-sm text-gray-400 font-light mb-6">Connect your LeetCode to generate a personalized Problem-Solving 3D universe.</p>

                {!loading ? (
                    <div className="flex flex-col gap-4 text-left">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-[#ffa116] mb-2">LeetCode Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                                placeholder="Enter your LeetCode username"
                                className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffa116]/50 transition-colors"
                            />
                        </div>

                        {error && <div className="text-red-400 text-sm">{error}</div>}

                        <div className="flex flex-col gap-3 mt-4">
                            <button
                                onClick={handleAnalyze}
                                className="w-full flex items-center justify-center gap-2 glow-button bg-[#ffa116]/30 border border-[#ffa116]/50 py-3 rounded-md text-[#ffa116] font-semibold uppercase tracking-widest hover:bg-[#ffa116]/40 transition-all"
                            >
                                <Code2 size={18} /> Analyze Profile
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
                        <div className="w-16 h-16 border-4 border-[#ffa116]/30 border-t-[#ffa116] rounded-full animate-spin mb-6"></div>
                        <div className="text-[#ffa116] font-mono text-sm uppercase tracking-widest text-center h-12">
                            {progress}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LeetcodeModal;
