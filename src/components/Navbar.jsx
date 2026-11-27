import React from 'react';
import { Home, Brain, BookOpen, GraduationCap, FolderSearch, Star, Network } from 'lucide-react';

const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'mindspace', label: 'MindSpace', icon: Brain },
    { id: 'dsa', label: 'DSA Galaxy', icon: Network },
    { id: 'tutor', label: 'AI Tutor', icon: BookOpen },
    { id: 'path', label: 'Learning Path', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderSearch },
    { id: 'skills', label: 'Skills', icon: Star },
];

const Navbar = ({ currentPage, setCurrentPage }) => {
    return (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
            <nav className="glass-panel px-6 py-3 flex items-center gap-8">
                {navItems.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        onClick={() => setCurrentPage(id)}
                        className={`flex flex-col items-center gap-1 transition-colors duration-300 ${currentPage === id ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-200'
                            }`}
                    >
                        <Icon size={20} className={currentPage === id ? 'neon-text' : ''} />
                        <span className="text-xs uppercase tracking-widest font-semibold">{label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default Navbar;
