import React, { useState } from 'react';
import { demoDeveloperData } from '../data/demoDeveloper';
import { buildDeveloperProfile } from '../utils/githubAnalyzer';
import { GitBranch, Play } from 'lucide-react';

const GithubModal = ({ onClose, onComplete }) => {
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState('');
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!username.trim()) {
            setError('Please enter a GitHub username.');
            return;
        }
        setError('');
        setLoading(true);
        try {
            const data = await buildDeveloperProfile(username.trim(), setProgress);
            setProgress('████████████████ 100%');
            setTimeout(() => {
                onComplete(data);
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
            onComplete(demoDeveloperData);
        }, 800);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="glass-panel w-full max-w-md p-8 relative overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold tracking-widest text-cyan-400 mb-2 uppercase">Discover Your Developer DNA</h2>
                <p className="text-sm text-gray-400 font-light mb-6">Connect your GitHub to generate a personalized 3D universe based on your repositories.</p>

                {!loading ? (
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-cyan-500 mb-2">GitHub Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                                placeholder="Enter your GitHub username"
                                className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                            />
                        </div>

                        {error && <div className="text-red-400 text-sm">{error}</div>}

                        <div className="flex flex-col gap-3 mt-4">
                            <button
                                onClick={handleAnalyze}
                                className="w-full flex items-center justify-center gap-2 glow-button bg-cyan-900/40 border border-cyan-500/50 py-3 rounded-md text-cyan-300 font-semibold uppercase tracking-widest hover:bg-cyan-800/60 transition-all"
                            >
                                <GitBranch size={18} /> Analyze Profile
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
                        <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-6"></div>
                        <div className="text-cyan-300 font-mono text-sm uppercase tracking-widest text-center h-12">
                            {progress}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GithubModal;
