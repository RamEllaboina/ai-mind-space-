import React, { useState } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';

export default function Tutor({ intelligence }) {
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Hello! I am your AI Tutor. I have analyzed your Developer Intelligence Profile. What would you like to know?', visual: null }
    ]);
    const [input, setInput] = useState('');

    const suggestions = [
        "What should I learn next?",
        "Explain my skill gaps",
        "Give me today's plan",
        "Recommend a project",
        "Help me with DSA",
        "Explain my GitHub profile"
    ];

    const generateResponse = (query) => {
        const q = query.toLowerCase();

        if (!intelligence) {
            return "Please connect your GitHub or LeetCode accounts on the Home page first so I can analyze your intelligence profile.";
        }

        const {
            strengths,
            areasToExplore,
            roadmap,
            learningData,
            recommendedProjects,
            github,
            leetcode
        } = intelligence;

        if (q.includes('learn next') || q.includes('next step') || q.includes('what should i learn')) {
            if (learningData?.roadmap?.length > 0) {
                const next = learningData.roadmap.find(r => r.priority === 'HIGH' || r.category === 'CURRENT SKILLS') || learningData.roadmap[0];
                return `Based on your current activity, **${next.title}** would be a useful next topic.\n\nReason: ${next.reason}`;
            }
            return "Keep expanding on your current strong domains. Check out your Learning Path for visual guidance!";
        }

        if (q.includes('skill gap') || q.includes('gap') || q.includes('weak')) {
            if (areasToExplore && areasToExplore.length > 0) {
                const gaps = areasToExplore.map(g => `• ${g.name}: ${g.reason}`).join('\n');
                return `Based on your profile, here are some areas with limited evidence that represent good opportunities for growth:\n\n${gaps}\n\nI recommend tackling these in your Learning Path.`;
            }
            return "You have a solid foundation! I don't see any glaring skill gaps right now.";
        }

        if (q.includes('today') && q.includes('plan')) {
            if (learningData?.dailyPlan) {
                const tasks = learningData.dailyPlan.map((t, i) => `${i + 1}. ${t.title} (${t.duration})`).join('\n');
                return `Here is your recommended mission for today based on your current focus:\n\n${tasks}\n\nComplete these to earn XP!`;
            }
            return "I don't have a daily plan ready for you yet. Check out the Mission Control panel.";
        }

        if (q.includes('recommend') && q.includes('project')) {
            if (recommendedProjects && recommendedProjects.length > 0) {
                const p = recommendedProjects[0];
                return `I recommend building a **${p.title}**.\n\nWhy: ${p.whyRecommended}\nDifficulty: ${p.difficulty}\nTechnologies: ${p.suggestedTech.join(', ')}\n\nThis will perfectly complement your current skill profile!`;
            }
            return "I don't have enough data to recommend a specific project right now.";
        }

        if (q.includes('dsa') || q.includes('leet')) {
            if (leetcode?.lowActivityTopics?.length > 0) {
                const low = leetcode.lowActivityTopics.join(', ');
                return `Your Problem-Solving profile shows good progress (Total solved: ${leetcode.totalSolved || 0}). However, you have limited activity in: ${low}.\n\nI recommend solving 2-3 easy problems in these categories this week to strengthen your foundation.`;
            }
            return "Keep practicing on LeetCode! Explore the DSA Galaxy to see your active skills.";
        }

        if (q.includes('github') || q.includes('technolog')) {
            if (github?.skills?.length > 0) {
                const top = github.skills.slice(0, 3).map(s => `${s.name} (${s.score} Score)`).join(', ');
                return `Your GitHub profile shows strong evidence of development activity.\n\nYour top utilized technologies are: ${top}.\n\nYou're doing well applying these in projects!`;
            }
            return "I couldn't find enough repository data to analyze your GitHub profile extensively.";
        }

        // Fallback QA
        if (q.includes('rag')) {
            return "RAG (Retrieval-Augmented Generation) combines information retrieval with language generation to produce answers grounded in external knowledge.";
        }

        return `I can only answer questions related to your Developer Intelligence Profile or basic AI concepts right now. Try asking about your strengths, or what you should learn next!`;
    };

    const handleSend = (textOverride) => {
        const query = (typeof textOverride === 'string') ? textOverride : input;
        if (!query.trim()) return;

        const userMsg = { role: 'user', text: query, visual: null };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        setTimeout(() => {
            let aiMsg = { role: 'ai', text: generateResponse(query), visual: null };
            setMessages(prev => [...prev, aiMsg]);
        }, 1000);
    };

    return (
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
            {/* Holographic Avatar Background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-cyan-500 mix-blend-screen filter blur-[100px] animate-pulse"></div>
                <div className="w-72 h-72 rounded-full bg-fuchsia-500 mix-blend-screen filter blur-[80px] absolute animate-pulse duration-700"></div>

                <div className="absolute flex flex-col items-center opacity-50">
                    <div className="w-24 h-32 border border-cyan-400 rounded-full border-t-4 mb-2 animate-pulse"></div>
                    <div className="w-40 h-10 border border-fuchsia-400 rounded-full border-t-2"></div>
                </div>
            </div>

            <div className="z-10 w-full max-w-4xl h-[75vh] glass-panel flex flex-col mt-16">
                <div className="px-6 py-4 border-b border-white/10 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <Sparkles className="text-cyan-400" />
                        <div>
                            <h2 className="text-xl font-bold tracking-widest text-white">AI TUTOR</h2>
                            <p className="text-xs text-gray-400 font-light tracking-wider">Ask anything about your Developer Profile.</p>
                        </div>
                    </div>
                    {/* Quick suggestion buttons */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {suggestions.map((s, i) => (
                            <button key={i} onClick={() => handleSend(s)} className="text-[10px] px-3 py-1.5 bg-cyan-900/40 hover:bg-cyan-800/60 transition-colors border border-cyan-500/30 text-cyan-300 rounded-full uppercase tracking-wider">
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-fuchsia-600' : 'bg-cyan-600'}`}>
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>
                            <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-fuchsia-900/40 rounded-tr-none' : 'bg-cyan-900/20 border border-cyan-500/20 rounded-tl-none'} text-gray-200 font-light leading-relaxed whitespace-pre-wrap`}>
                                    {msg.text}
                                </div>
                                {msg.visual && msg.visual}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-white/10">
                    <div className="relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about your profile..."
                            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-12 focus:outline-none focus:border-cyan-500/50 text-white placeholder-gray-500 transition-colors"
                        />
                        <button
                            onClick={() => handleSend()}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-cyan-600 hover:bg-cyan-500 rounded-full text-white transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
