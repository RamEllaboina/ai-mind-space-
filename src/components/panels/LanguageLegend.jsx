import React from 'react';
import { getLanguageColor } from '../../utils/languageColors';

export const LanguageLegend = ({ langStats }) => {
    return (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 glass-panel px-6 py-3 flex items-center gap-6 z-40 overflow-x-auto max-w-[90vw]">
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold hidden md:block">Languages</span>
            {langStats.map(lang => (
                <div key={lang.name} className="flex items-center gap-2 text-xs text-gray-300 font-medium whitespace-nowrap">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getLanguageColor(lang.name) }} />
                    <span>{lang.name} <span className="text-gray-500 ml-1">{lang.count}</span></span>
                </div>
            ))}
        </div>
    );
};
