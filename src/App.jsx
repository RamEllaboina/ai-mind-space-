import React, { useState } from 'react';
import Home from './pages/Home';
import MindSpace from './pages/MindSpace';
import Projects from './pages/Projects';
import Tutor from './pages/Tutor';
import LearningPath from './pages/LearningPath';
import SkillsGalaxy from './pages/SkillsGalaxy';
import Navbar from './components/Navbar';
import SyncModal from './components/SyncModal';
import DSAGalaxy from './components/DSAGalaxy';
import { buildDeveloperIntelligence } from './intelligence/developerAnalyzer';
import InsightCards from './components/InsightCards';
import MissionControl from './components/MissionControl';
import DeveloperDNA from './components/DeveloperDNA';
import { InteractionProvider } from './interaction/InteractionManager';

import RepoUniverse from './pages/RepoUniverse';

function App() {
  // Can be 'home', 'mindspace', 'tutor', 'path', 'projects', 'skills', 'repo-universe'
  const [currentPage, setCurrentPage] = useState('home');
  const [developerData, setDeveloperData] = useState(null);
  const [focusedRepo, setFocusedRepo] = useState(null);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [showDNA, setShowDNA] = useState(true);
  const [showMissionControl, setShowMissionControl] = useState(false);

  const handleSyncComplete = ({ githubData, leetcodeData }) => {
    const ghData = githubData.github || githubData;
    const lcData = leetcodeData.leetcode || leetcodeData;
    const profile = githubData.profile || { username: 'User', repositories: 0 };

    setDeveloperData(prev => {
      const newGithub = {
        languages: ghData.languages,
        skills: ghData.skills,
        projects: ghData.projects
      };

      const newProfile = prev?.profile || profile;

      const intelligence = buildDeveloperIntelligence(newGithub, lcData);

      return {
        ...prev,
        profile: newProfile,
        github: newGithub,
        leetcode: lcData,
        intelligence: intelligence,
        source: 'combined'
      };
    });

    setShowSyncModal(false);
    setCurrentPage('dsa'); // As requested, we will see the leetcode page after this update
  };

  const handleInsightNavigate = (targetNode, category) => {
    if (category === 'leetcode' || category === 'recommendation') {
      setCurrentPage('dsa');
    } else {
      setCurrentPage('mindspace');
    }
  };

  const handleDiveIntoRepo = (repo) => {
    setFocusedRepo(repo);
    setCurrentPage('repo-universe');
  }

  return (
    <InteractionProvider>
      <div className="w-screen h-screen relative bg-[var(--color-dark-space)] text-white overflow-hidden font-sans">
        {currentPage !== 'home' && currentPage !== 'repo-universe' && <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />}

        {currentPage === 'home' && <Home onEnter={() => setCurrentPage('mindspace')} onAnalyze={() => setShowSyncModal(true)} />}

        {currentPage === 'mindspace' && (
          <>
            <MindSpace developerData={developerData} onDive={handleDiveIntoRepo} />
            {developerData?.intelligence?.insights && (
              <InsightCards insights={developerData.intelligence.insights} onNavigate={handleInsightNavigate} />
            )}
          </>
        )}

        {currentPage === 'repo-universe' && (
          <RepoUniverse repo={focusedRepo} onBack={() => setCurrentPage('mindspace')} />
        )}

        {currentPage === 'dsa' && <DSAGalaxy topics={developerData?.leetcode?.topics} />}
        {currentPage === 'tutor' && <Tutor intelligence={developerData?.intelligence} />}
        {currentPage === 'path' && <LearningPath roadmap={developerData?.intelligence?.roadmap} />}
        {currentPage === 'projects' && <Projects projects={developerData?.github?.projects} recommendedProjects={developerData?.intelligence?.recommendedProjects} />}
        {currentPage === 'skills' && <SkillsGalaxy skills={developerData?.github?.skills} />}

        {showSyncModal && (
          <SyncModal
            onClose={() => setShowSyncModal(false)}
            onComplete={handleSyncComplete}
          />
        )}

        {developerData && showDNA && currentPage !== 'home' && currentPage !== 'repo-universe' && (
          <DeveloperDNA data={developerData} onClose={() => setShowDNA(false)} />
        )}

        {/* Floating My Developer Mission Button */}
        {developerData && currentPage !== 'home' && currentPage !== 'repo-universe' && (
          <button
            onClick={() => setShowMissionControl(true)}
            className="fixed bottom-6 right-6 z-40 bg-fuchsia-900/50 border border-fuchsia-500/80 px-4 py-2 text-fuchsia-300 font-bold uppercase tracking-widest hover:bg-fuchsia-800/80 transition-all rounded shadow-[0_0_15px_rgba(255,0,255,0.3)] backdrop-blur-sm"
          >
            MY DEVELOPER MISSION
          </button>
        )}

        {showMissionControl && (
          <MissionControl data={developerData} onClose={() => setShowMissionControl(false)} />
        )}
      </div>
    </InteractionProvider>
  );
}

export default App;
