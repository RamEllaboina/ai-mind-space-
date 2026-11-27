import React from 'react';
import { getLanguageColor } from '../../utils/languageColors';

export const RepositoryDetails = ({ repo, onClose, onDive }) => {
    if (!repo) return null;
    const langColor = getLanguageColor(repo.language);
    return (
        <div className="absolute top-20 right-6 w-96 glass-panel p-6 z-40 flex flex-col max-h-[85vh] overflow-y-auto">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">✕</button>
            <div className="flex items-center gap-3 mb-4 pr-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                </div>
                <div>
                    <h2 className="text-lg font-black tracking-wide text-white leading-tight break-words">{repo.name}</h2>
                    <a href={repo.url} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors mt-0.5 w-max">
                        {repo.url.replace('https://', '')}
                    </a>
                </div>
            </div>
            <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">{repo.description}</p>
            <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: langColor }} /> {repo.language || 'Unknown'}</div>
                    <span className="text-gray-400 text-[10px]">Primary</span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-gray-700/50">
                    <div className="h-full" style={{ width: '75%', backgroundColor: langColor }}></div>
                    <div className="h-full bg-gray-500" style={{ width: '25%' }}></div>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-black/30 border border-white/5 rounded-lg p-3 flex flex-col items-center">
                    <span className="text-gray-400 text-xs mb-1">★ Stars</span>
                    <span className="text-lg font-bold text-white">{repo.stars}</span>
                </div>
                <div className="bg-black/30 border border-white/5 rounded-lg p-3 flex flex-col items-center">
                    <span className="text-gray-400 text-xs mb-1">⑂ Forks</span>
                    <span className="text-lg font-bold text-white">{repo.forks}</span>
                </div>
                <div className="bg-black/30 border border-white/5 rounded-lg p-3 flex flex-col items-center">
                    <span className="text-gray-400 text-xs mb-1">👀 Watch</span>
                    <span className="text-lg font-bold text-white">{repo.watchers}</span>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs text-gray-400 mb-6 px-1">
                <div><span className="block uppercase tracking-widest text-[9px] mb-1">Created</span><span className="text-gray-200">{repo.createdAt ? new Date(repo.createdAt).toLocaleDateString() : 'N/A'}</span></div>
                <div><span className="block uppercase tracking-widest text-[9px] mb-1">Last Updated</span><span className="text-gray-200">{repo.updatedAt ? new Date(repo.updatedAt).toLocaleDateString() : 'N/A'}</span></div>
            </div>
            {repo.topics && repo.topics.length > 0 && (
                <div className="mb-6">
                    <span className="block uppercase tracking-widest text-[9px] text-gray-400 mb-2 px-1">Topics</span>
                    <div className="flex flex-wrap gap-2">
                        {repo.topics.map(t => (<span key={t} className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-[10px] text-indigo-300 font-medium tracking-wide">{t}</span>))}
                    </div>
                </div>
            )}
            <div className="flex flex-col gap-3 mt-auto">
                <button onClick={onDive} className="w-full flex items-center justify-center gap-2 glow-button bg-cyan-600/20 border border-cyan-500/50 py-3 rounded-xl text-cyan-300 font-bold uppercase tracking-widest text-xs hover:bg-cyan-500/40 hover:text-white transition-all shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    ENTER REPO MATRIX (3D)
                </button>
                <a href={repo.url} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 glow-button bg-indigo-600/20 border border-indigo-500/50 py-3 rounded-xl text-indigo-200 font-bold uppercase tracking-widest text-xs hover:bg-indigo-500/40 hover:text-white transition-all">Open in GitHub</a>
            </div>
        </div>
    );
};
