export const LANGUAGE_COLORS = {
    JavaScript: '#facc15', // yellow
    TypeScript: '#3b82f6', // blue
    Python: '#38bdf8', // cyan/blue
    Java: '#ef4444', // red
    Rust: '#f97316', // orange
    Go: '#00add8',
    C: '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    Ruby: '#701516',
    PHP: '#4F5D95',
    HTML: '#e34c26',
    CSS: '#563d7c',
    React: '#61dafb',
    Kotlin: '#A97BFF',
    Markdown: '#ffffff',
    Default: '#8b5cf6' // purple
};

export const getLanguageColor = (language) => {
    return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Default;
};
