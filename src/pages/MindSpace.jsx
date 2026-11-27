import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

import { UserNode } from '../components/3d/UserNode';
import { RepositoryNode } from '../components/3d/RepositoryNode';
import { ConnectionLine } from '../components/3d/ConnectionLine';
import { ControlPanel } from '../components/panels/ControlPanel';
import { RepositoryDetails } from '../components/panels/RepositoryDetails';
import { LanguageLegend } from '../components/panels/LanguageLegend';

// A component to manage physics layout and connections
const RepositoryScene = ({ repositories, selectedRepo, onSelectRepo, options }) => {
    const { nodeSize, nodeSpacing, connectionOpacity, showConnections, enablePhysics, showLabels } = options;

    // Generate stable positions in a spherical/spiral distribution for repos
    const repoPositions = useMemo(() => {
        const positions = new Map();
        repositories.forEach((repo, index) => {
            const count = repositories.length;
            // Fibonacci sphere distribution for even spread
            const phi = Math.acos(1 - 2 * (index + 0.5) / count);
            const theta = Math.PI * (1 + Math.sqrt(5)) * index;

            // Adjust radius based on node spacing
            const radius = 5 + (nodeSpacing * 3);

            const x = radius * Math.cos(theta) * Math.sin(phi);
            const z = radius * Math.sin(theta) * Math.sin(phi);
            const y = radius * Math.cos(phi) * 0.7; // flatten slightly

            positions.set(repo.name, [x, y, z]);
        });
        return positions;
    }, [repositories, nodeSpacing]);

    // Physics gently animates the Y positions using frametime
    const groupRef = useRef();
    useFrame((state) => {
        if (groupRef.current && enablePhysics) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
        } else if (groupRef.current) {
            groupRef.current.rotation.y = 0;
        }
    });

    return (
        <group ref={groupRef}>
            <UserNode profile={repositories[0]?.ownerProfile || {}} />

            {repositories.map(repo => {
                const pos = repoPositions.get(repo.name);
                const isSelected = selectedRepo?.name === repo.name;

                return (
                    <group key={repo.name}>
                        <RepositoryNode
                            repo={repo}
                            position={pos}
                            isSelected={isSelected}
                            onClick={onSelectRepo}
                            showLabels={showLabels}
                            sizeMultiplier={nodeSize}
                        />
                        {showConnections && (
                            <ConnectionLine
                                startPosition={[0, 0, 0]}
                                endPosition={pos}
                                isSelected={isSelected}
                                language={repo.language}
                                opacityLevel={connectionOpacity}
                            />
                        )}
                    </group>
                );
            })}
        </group>
    );
};

const MindSpace = ({ developerData, onDive }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('All Repositories'); // All Repositories, Most Active, By Language
    const [nodeSize, setNodeSize] = useState(1);
    const [nodeSpacing, setNodeSpacing] = useState(1.5);
    const [connectionOpacity, setConnectionOpacity] = useState(0.7);
    const [showConnections, setShowConnections] = useState(true);
    const [enablePhysics, setEnablePhysics] = useState(true);
    const [showLabels, setShowLabels] = useState(true);

    const [selectedRepo, setSelectedRepo] = useState(null);

    const orbitRef = useRef();

    // Reset selection when clicking background
    const clearSelection = useCallback(() => {
        setSelectedRepo(null);
    }, []);

    const handleRepoSelect = useCallback((repo) => {
        onDive(repo);
    }, [onDive]);

    // Filter and sort the repositories
    const filteredRepos = useMemo(() => {
        const sourceRepos = developerData?.github?.projects || [];

        let filtered = sourceRepos.filter(repo =>
            repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            repo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            repo.topics?.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
        );

        if (viewMode === 'Most Active') {
            filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
        } else if (viewMode === 'By Language') {
            filtered.sort((a, b) => (a.language || '').localeCompare(b.language || ''));
        }

        // Attach profile references so UserNode can read it
        return filtered.map(r => ({ ...r, ownerProfile: developerData?.profile }));
    }, [developerData, searchTerm, viewMode]);

    // Compute lang stats
    const langStats = useMemo(() => {
        const stats = {};
        const sourceRepos = developerData?.github?.projects || [];
        sourceRepos.forEach(repo => {
            const lang = repo.language || 'Unknown';
            stats[lang] = (stats[lang] || 0) + 1;
        });
        return Object.entries(stats)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    }, [developerData]);

    const overallStats = useMemo(() => {
        const repos = developerData?.github?.projects || [];
        const stars = repos.reduce((sum, r) => sum + r.stars, 0);
        return {
            repos: repos.length,
            languages: langStats.length,
            stars,
            followers: developerData?.profile?.followers || 0
        };
    }, [developerData, langStats]);


    return (
        <div className="w-full h-[100dvh] relative overflow-hidden bg-[var(--color-dark-space)] mesh-bg font-sans" onClick={clearSelection}>

            <ControlPanel
                searchTerm={searchTerm} setSearchTerm={setSearchTerm}
                viewMode={viewMode} setViewMode={setViewMode}
                nodeSize={nodeSize} setNodeSize={setNodeSize}
                nodeSpacing={nodeSpacing} setNodeSpacing={setNodeSpacing}
                connectionOpacity={connectionOpacity} setConnectionOpacity={setConnectionOpacity}
                showConnections={showConnections} setShowConnections={setShowConnections}
                enablePhysics={enablePhysics} setEnablePhysics={setEnablePhysics}
                showLabels={showLabels} setShowLabels={setShowLabels}
                stats={overallStats}
            />

            <RepositoryDetails repo={selectedRepo} onClose={() => setSelectedRepo(null)} onDive={() => onDive(selectedRepo)} />

            {langStats.length > 0 && <LanguageLegend langStats={langStats} />}

            <div className="absolute inset-0 z-0 text-white">
                <Canvas camera={{ position: [0, 5, 25], fov: 45 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.8} />
                    <pointLight position={[0, 0, 0]} intensity={3} color="#fff" />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} />

                    {/* Environment map is REQUIRED for MeshPhysicalMaterial glass to render/reflect properly */}
                    <Environment preset="city" />

                    <RepositoryScene
                        repositories={filteredRepos}
                        selectedRepo={selectedRepo}
                        onSelectRepo={handleRepoSelect}
                        options={{ nodeSize, nodeSpacing, connectionOpacity, showConnections, enablePhysics, showLabels }}
                    />

                    <Stars radius={150} depth={50} count={3000} factor={4} saturation={0.5} fade speed={0.5} />
                    <OrbitControls
                        ref={orbitRef}
                        makeDefault
                        enableDamping
                        dampingFactor={0.05}
                        autoRotate={!selectedRepo && enablePhysics}
                        autoRotateSpeed={0.3}
                        maxDistance={50}
                        minDistance={5}
                    />
                </Canvas>
            </div>
            {/* Cinematic Vignette */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,2,4,0.8)_100%)]" />
        </div>
    );
};

export default MindSpace;
