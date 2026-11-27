import React from 'react';

const InsightCards = ({ insights, onNavigate }) => {
    if (!insights || insights.length === 0) return null;

    return (
        <div className="absolute right-10 top-32 flex flex-col gap-4 z-40 w-80 pointer-events-none">
            {insights.map((insight, index) => (
                <div
                    key={index}
                    className="glass-panel p-4 pointer-events-auto cursor-pointer hover:border-cyan-500/50 hover:bg-white/10 transition-all group"
                    onClick={() => onNavigate(insight.targetNode, insight.category)}
                >
                    <div className="text-[10px] font-bold uppercase tracking-widest mb-1 
                                    text-gray-400 group-hover:text-cyan-400">
                        {insight.title || insight.category}
                    </div>
                    <p className="text-sm font-light text-gray-300">
                        {insight.content}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default InsightCards;
