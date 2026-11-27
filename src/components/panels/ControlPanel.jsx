import React from 'react';
import { Search } from 'lucide-react';

export const ControlPanel = ({
    searchTerm, setSearchTerm,
    viewMode, setViewMode,
    nodeSize, setNodeSize,
    nodeSpacing, setNodeSpacing,
    connectionOpacity, setConnectionOpacity,
    showConnections, setShowConnections,
    enablePhysics, setEnablePhysics,
    showLabels, setShowLabels,
    stats
}) => {
    return (
        <div className="absolute top-20 left-6 w-80 glass-panel p-5 flex flex-col gap-6 z-40 max-h-[calc(100vh-140px)] overflow-y-auto">

            <div>
                <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-4">3D Repository Mind Map</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search repository..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                </div>
            </div>

            <div>
                <h3 className="text-[10px] text-gray-400 uppercase tracking-widest mb-3">View Mode</h3>
                <div className="flex flex-col gap-2 scale-90 origin-top-left w-[110%]">
                    {['All Repositories', 'Most Active', 'By Language'].map(mode => (
                        <label key={mode} className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${viewMode === mode ? 'border-indigo-400' : 'border-gray-500 group-hover:border-gray-400'}`}>
                                {viewMode === mode && <div className="w-2 h-2 rounded-full bg-indigo-400" />}
                            </div>
                            <span className={`text-sm tracking-wide ${viewMode === mode ? 'text-indigo-200' : 'text-gray-300 group-hover:text-white'}`}>{mode}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {[
                    { label: 'NODE SIZE', val: nodeSize, set: setNodeSize, max: 2 },
                    { label: 'NODE SPACING', val: nodeSpacing, set: setNodeSpacing, max: 3 },
                    { label: 'CONNECTION OPACITY', val: connectionOpacity, set: setConnectionOpacity, max: 1 }
                ].map((slider) => (
                    <div key={slider.label}>
                        <div className="flex justify-between text-[10px] text-gray-400 uppercase tracking-widest mb-2">
                            <span>{slider.label}</span>
                            <span>{Math.round((slider.val / slider.max) * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0" max={slider.max} step={slider.max / 100}
                            value={slider.val}
                            onChange={(e) => slider.set(parseFloat(e.target.value))}
                            className="w-full h-1 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-3 py-4 border-y border-white/5">
                {[
                    { label: 'Show Connections', state: showConnections, set: setShowConnections },
                    { label: 'Enable Physics', state: enablePhysics, set: setEnablePhysics },
                    { label: 'Show Labels', state: showLabels, set: setShowLabels }
                ].map(toggle => (
                    <div key={toggle.label} className="flex justify-between items-center text-sm text-gray-300">
                        <span>{toggle.label}</span>
                        <button
                            onClick={() => toggle.set(!toggle.state)}
                            className={`w-10 h-5 rounded-full relative transition-colors ${toggle.state ? 'bg-indigo-500' : 'bg-gray-700'}`}
                        >
                            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${toggle.state ? 'right-0.5 border border-indigo-400' : 'left-0.5 border border-gray-600'}`} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Repositories</span>
                    <span className="text-white font-mono">{stats.repos}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Languages</span>
                    <span className="text-white font-mono">{stats.languages}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Total Stars</span>
                    <span className="text-white font-mono">{stats.stars}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Followers</span>
                    <span className="text-white font-mono">{stats.followers}</span>
                </div>
            </div>

        </div>
    );
};
