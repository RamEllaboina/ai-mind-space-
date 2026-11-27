import React from 'react';

const WeeklyPlan = ({ weeklyPlan }) => {
    return (
        <div className="glass-panel p-4">
            <h3 className="text-fuchsia-400 font-bold mb-4 tracking-wider">7-DAY PLAN</h3>
            <div className="flex flex-col gap-2">
                {weeklyPlan.map((dayPlan, index) => (
                    <div key={index} className="flex items-center gap-4 border-b border-fuchsia-900/30 pb-2 last:border-0 last:pb-0">
                        <span className="text-fuchsia-300 font-bold text-xs w-24">{dayPlan.day}</span>
                        <span className="text-gray-300 text-sm">→ {dayPlan.focus}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklyPlan;
