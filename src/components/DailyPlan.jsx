import React from 'react';

const DailyPlan = ({ dailyPlan }) => {
    return (
        <div className="glass-panel p-4">
            <h3 className="text-cyan-400 font-bold mb-4 tracking-wider">TODAY'S MISSION</h3>
            <ul className="space-y-3">
                {dailyPlan.map((task, index) => (
                    <li key={index} className="flex justify-between items-center bg-cyan-900/20 p-2 border border-cyan-800/30 rounded">
                        <span className="text-gray-200 text-sm">{index + 1}. {task.title}</span>
                        <span className="text-cyan-500 text-xs">{task.duration}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DailyPlan;
