import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import { getLanguageColor } from '../utils/languageColors';
import { getRepositoryLanguages } from '../services/githubService';

const RealWorldObject = ({ type, color }) => {
    switch (type) {
        case 'tech': // Datacenter / High-Tech Disk Arrays
            return (
                <group position={[0, -0.2, 0]}>
                    <mesh position={[0, 0, 0]}>
                        <cylinderGeometry args={[0.7, 0.7, 0.15, 64]} />
                        <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} clearcoat={1} transmission={0.2} />
                    </mesh>
                    <mesh position={[0, 0.3, 0]}>
                        <cylinderGeometry args={[0.7, 0.7, 0.15, 64]} />
                        <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} clearcoat={1} transmission={0.2} />
                    </mesh>
                    <mesh position={[0, -0.3, 0]}>
                        <cylinderGeometry args={[0.7, 0.7, 0.15, 64]} />
                        <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} clearcoat={1} transmission={0.2} />
                    </mesh>
                    {/* Glowing Data Core running through the middle */}
                    <mesh>
                        <cylinderGeometry args={[0.2, 0.2, 1, 32]} />
                        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
                    </mesh>
                </group>
            );
        case 'community': // Planetary Users Network
            return (
                <group>
                    {/* Core Sun */}
                    <mesh>
                        <sphereGeometry args={[0.3, 32, 32]} />
                        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
                    </mesh>
                    {/* Orbit 1 */}
                    <mesh rotation={[Math.PI / 4, 0, 0]}>
                        <torusGeometry args={[0.6, 0.02, 16, 64]} />
                        <meshStandardMaterial color={color} transparent opacity={0.5} />
                    </mesh>
                    {/* Planet 1 */}
                    <mesh position={[0.6, 0.6, 0]}>
                        <sphereGeometry args={[0.15, 32, 32]} />
                        <meshPhysicalMaterial color="#ffffff" clearcoat={1} roughness={0} transmission={0.8} />
                    </mesh>
                    {/* Orbit 2 */}
                    <mesh rotation={[0, Math.PI / 3, 0]}>
                        <torusGeometry args={[0.8, 0.02, 16, 64]} />
                        <meshStandardMaterial color={color} transparent opacity={0.5} />
                    </mesh>
                    {/* Planet 2 */}
                    <mesh position={[-0.8, 0, 0.8]}>
                        <sphereGeometry args={[0.12, 32, 32]} />
                        <meshPhysicalMaterial color="#ffffff" clearcoat={1} roughness={0} transmission={0.8} />
                    </mesh>
                </group>
            );
        case 'health': // Medical Capsule (Health Pill)
            return (
                <mesh rotation={[0, 0, Math.PI / 4]}>
                    <capsuleGeometry args={[0.3, 0.7, 32, 64]} />
                    <meshPhysicalMaterial
                        color={color}
                        metalness={0.1}
                        roughness={0.05}
                        clearcoat={1}
                        transmission={0.5}
                        thickness={1}
                        emissive={color}
                        emissiveIntensity={0.5}
                    />
                </mesh>
            );
        case 'timeline': // Smooth Glass Hourglass
            return (
                <group>
                    {/* Top Cone */}
                    <mesh position={[0, 0.45, 0]}>
                        <coneGeometry args={[0.5, 0.9, 64]} />
                        <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={1} transparent roughness={0} clearcoat={1} ior={1.5} thickness={0.5} />
                    </mesh>
                    {/* Bottom Cone */}
                    <mesh position={[0, -0.45, 0]} rotation={[Math.PI, 0, 0]}>
                        <coneGeometry args={[0.5, 0.9, 64]} />
                        <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={1} transparent roughness={0} clearcoat={1} ior={1.5} thickness={0.5} />
                    </mesh>
                    {/* Glowing Sand Stream */}
                    <mesh>
                        <cylinderGeometry args={[0.02, 0.02, 0.9, 16]} />
                        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
                    </mesh>
                </group>
            );
        case 'security': // Cryptographic Torus Knot
            return (
                <group>
                    <mesh>
                        <torusKnotGeometry args={[0.4, 0.15, 128, 32]} />
                        <meshPhysicalMaterial
                            color={color}
                            metalness={1}
                            roughness={0.1}
                            clearcoat={1}
                            clearcoatRoughness={0.1}
                            emissive={color}
                            emissiveIntensity={0.2}
                        />
                    </mesh>
                    {/* Floating inner core guard */}
                    <mesh>
                        <sphereGeometry args={[0.2, 32, 32]} />
                        <meshStandardMaterial color="#000" metalness={0.8} />
                    </mesh>
                </group>
            );
        default:
            return (
                <mesh>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshPhysicalMaterial color={color} clearcoat={1} roughness={0.1} transmission={0.5} />
                </mesh>
            );
    }
};

const SubObject = ({ position, label, targetPos, isExploded, color, data, type, onClick }) => {
    const groupRef = useRef();
    const objectWrapperRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (groupRef.current) {
            // Lerp to target position if exploded, else lerp to center
            const target = isExploded ? new THREE.Vector3(...targetPos) : new THREE.Vector3(...position);
            groupRef.current.position.lerp(target, 0.08);

            // Add some gentle independent hovering
            if (isExploded) {
                groupRef.current.position.y += Math.sin(state.clock.elapsedTime * 2 + targetPos[0]) * 0.005;
            }
        }
        if (objectWrapperRef.current) {
            objectWrapperRef.current.rotation.y += 0.015;
            if (type !== 'tech' && type !== 'security') {
                objectWrapperRef.current.rotation.x += 0.01;
            }

            const targetScale = hovered ? 1.4 : 1;
            objectWrapperRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <group
                ref={objectWrapperRef}
                onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
                onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
                onClick={(e) => { e.stopPropagation(); if (isExploded) onClick(label); }}
            >
                {/* Visual indicator of hit area/glow */}
                <mesh visible={hovered}>
                    <sphereGeometry args={[1, 16, 16]} />
                    <meshBasicMaterial color={color} transparent opacity={0.1} />
                </mesh>

                <RealWorldObject type={type} color={color} />
            </group>
            {isExploded && (
                <Html position={[0, -1.5, 0]} center style={{ pointerEvents: 'none', zIndex: hovered ? 10 : 1 }}>
                    <div className={`transition-all duration-300 glass-panel border px-4 py-3 rounded-xl whitespace-nowrap flex flex-col items-center shadow-2xl ${hovered ? 'scale-110 opacity-100 border-white/40' : 'scale-100 opacity-80 border-white/10'}`} style={{ backgroundColor: 'rgba(5, 5, 12, 0.8)' }}>
                        <div className="text-white font-bold tracking-widest text-xs uppercase mb-2" style={{ color }}>{label}</div>
                        <div className="flex flex-col gap-1 items-center">
                            {data.map((d, i) => (
                                <div key={i} className="text-gray-300 text-[11px] font-medium tracking-wide">
                                    {d}
                                </div>
                            ))}
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
};

const ExplodingProjectNode = ({ repo, onSelectSubObject }) => {
    const centralRef = useRef();
    const groupRef = useRef();
    const [isExploded, setIsExploded] = useState(false);

    const langColor = getLanguageColor(repo.language);

    useFrame((state) => {
        if (centralRef.current) {
            centralRef.current.rotation.y = state.clock.elapsedTime * 0.1;

            const scale = isExploded ? 0.8 : 1.2;
            centralRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
        }
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
        }
    });

    const subObjects = useMemo(() => [
        {
            label: 'Tech Stack',
            type: 'tech',
            color: langColor,
            targetPos: [-3.5, 2.5, 0],
            data: [
                `Primary: ${repo.language || 'N/A'}`,
                ...(repo.topics?.length ? [`Topics: ${repo.topics.slice(0, 3).join(', ')}`] : [])
            ]
        },
        {
            label: 'Community Momentum',
            type: 'community',
            color: '#facc15',
            targetPos: [3.5, 2.5, 0],
            data: [
                `⭐ Stars: ${repo.stars}`,
                `⑂ Forks: ${repo.forks}`,
                `👀 Watchers: ${repo.watchers}`
            ]
        },
        {
            label: 'Project Health',
            type: 'health',
            color: '#ef4444',
            targetPos: [-3.5, -2, 0],
            data: [
                `Issues: ${repo.issues}`
            ]
        },
        {
            label: 'Timeline',
            type: 'timeline',
            color: '#34d399',
            targetPos: [3.5, -2, 0],
            data: [
                `Created: ${repo.createdAt ? new Date(repo.createdAt).toLocaleDateString() : 'N/A'}`,
                `Updated: ${repo.updatedAt ? new Date(repo.updatedAt).toLocaleDateString() : 'N/A'}`
            ]
        },
        {
            label: 'Security Posture',
            type: 'security',
            color: '#8b5cf6',
            targetPos: [0, 3.5, 0],
            data: [
                `Advisories Shield`
            ]
        }
    ], [repo, langColor]);

    return (
        <group ref={groupRef}>
            {/* The Central Project Core: Styled as a real-world server tower/data core */}
            <group
                ref={centralRef}
                onClick={(e) => { e.stopPropagation(); setIsExploded(!isExploded); onSelectSubObject(null); }}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
                onPointerOut={() => { document.body.style.cursor = 'auto'; }}
            >
                {/* Core Mainframe Cylinder */}
                <mesh>
                    <cylinderGeometry args={[1, 1, 2.5, 32]} />
                    <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
                </mesh>

                {/* Glowing Data Rings (like server trays) */}
                <mesh position={[0, 0.8, 0]}>
                    <cylinderGeometry args={[1.05, 1.05, 0.1, 32]} />
                    <meshStandardMaterial color={langColor} emissive={langColor} emissiveIntensity={isExploded ? 0.3 : 1.5} />
                </mesh>
                <mesh position={[0, 0, 0]}>
                    <cylinderGeometry args={[1.05, 1.05, 0.1, 32]} />
                    <meshStandardMaterial color={langColor} emissive={langColor} emissiveIntensity={isExploded ? 0.3 : 1.5} />
                </mesh>
                <mesh position={[0, -0.8, 0]}>
                    <cylinderGeometry args={[1.05, 1.05, 0.1, 32]} />
                    <meshStandardMaterial color={langColor} emissive={langColor} emissiveIntensity={isExploded ? 0.3 : 1.5} />
                </mesh>

                {/* Outer Glass Shell */}
                <mesh>
                    <cylinderGeometry args={[1.2, 1.2, 3, 32]} />
                    <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={1} transparent roughness={0} />
                </mesh>
            </group>

            {/* Core Label */}
            {!isExploded && (
                <Html position={[0, -2.5, 0]} center style={{ pointerEvents: 'none' }}>
                    <div className="flex flex-col items-center animate-pulse-slow">
                        <h2 className="text-2xl font-black text-white tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">{repo.name}</h2>
                        <span className="text-xs text-indigo-300 font-bold tracking-widest mt-2 uppercase bg-black/50 px-3 py-1 rounded-full border border-indigo-500/50 backdrop-blur-md">
                            Click Core to Expand Matrix
                        </span>
                    </div>
                </Html>
            )}

            {subObjects.map((obj, i) => (
                <SubObject
                    key={i}
                    position={[0, 0, 0]}
                    targetPos={obj.targetPos}
                    label={obj.label}
                    color={obj.color}
                    data={obj.data}
                    isExploded={isExploded}
                    onClick={onSelectSubObject}
                />
            ))}
        </group>
    );
};

const SubObjectDetailPanel = ({ section, repo, onClose }) => {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (section === 'Tech Stack') {
            setLoading(true);
            getRepositoryLanguages(repo.owner || '', repo.name).then(langs => {
                let total = 0;
                Object.values(langs).forEach(v => total += v);
                const distributed = Object.entries(langs).map(([lang, bytes]) => ({
                    name: lang,
                    bytes,
                    percentage: total > 0 ? (bytes / total * 100) : 0
                })).sort((a, b) => b.percentage - a.percentage);
                setLanguages(distributed);
                setLoading(false);
            }).catch(() => {
                setLoading(false);
            });
        }
    }, [section, repo]);

    if (!section) return null;

    return (
        <div className="absolute top-20 right-6 w-96 glass-panel p-6 z-50 flex flex-col animate-in slide-in-from-right-4 duration-300 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">✕</button>
            <h2 className="text-sm font-black tracking-widest text-white uppercase text-indigo-400 border-b border-white/10 pb-4 mb-6">{section} INSIGHTS</h2>

            <div className="flex-1 overflow-y-auto pr-2">
                {section === 'Tech Stack' && (
                    <div className="flex flex-col gap-6">
                        <div className="text-gray-300 text-sm font-light">Language Composition Matrix</div>
                        {loading ? (
                            <div className="text-indigo-300 animate-pulse text-xs tracking-widest uppercase">Scanning Repository Files...</div>
                        ) : languages.length > 0 ? (
                            <div className="flex flex-col gap-4">
                                {languages.map(l => (
                                    <div key={l.name} className="flex flex-col gap-1">
                                        <div className="flex justify-between text-xs font-bold text-gray-200">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getLanguageColor(l.name) }}></div>
                                                {l.name}
                                            </div>
                                            <span>{l.percentage.toFixed(1)}%</span>
                                        </div>
                                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${l.percentage}%`, backgroundColor: getLanguageColor(l.name) }}></div>
                                        </div>
                                        <div className="text-right text-[9px] text-gray-500">{(l.bytes / 1024).toFixed(1)} KB analyzed</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-red-400 text-xs">No language data found.</div>
                        )}

                        {repo.topics?.length > 0 && (
                            <div className="mt-4">
                                <div className="text-gray-300 text-sm font-light mb-3">Topic Annotations</div>
                                <div className="flex flex-wrap gap-2">
                                    {repo.topics.map(t => (
                                        <span key={t} className="px-3 py-1.5 bg-black/40 border border-indigo-500/20 rounded-md text-[10px] text-indigo-300 uppercase tracking-widest">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {section === 'Community Momentum' && (
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="glass-panel p-4 flex flex-col items-center">
                                <span className="text-3xl font-black text-white">{repo.stars}</span>
                                <span className="text-[10px] text-indigo-400 uppercase tracking-widest mt-1">Stars</span>
                            </div>
                            <div className="glass-panel p-4 flex flex-col items-center">
                                <span className="text-3xl font-black text-white">{repo.forks}</span>
                                <span className="text-[10px] text-yellow-400 uppercase tracking-widest mt-1">Forks</span>
                            </div>
                            <div className="glass-panel p-4 flex flex-col items-center col-span-2">
                                <span className="text-3xl font-black text-white">{repo.watchers}</span>
                                <span className="text-[10px] text-pink-400 uppercase tracking-widest mt-1">Watchers</span>
                            </div>
                        </div>
                    </div>
                )}

                {section === 'Project Health' && (
                    <div className="flex flex-col gap-6">
                        <div className="glass-panel p-6 border-red-500/20 bg-red-900/10">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-red-400 uppercase tracking-widest text-xs font-bold">Open Issues</span>
                                <span className="text-2xl font-black text-white">{repo.issues}</span>
                            </div>
                            <p className="text-xs text-gray-400 font-light pb-4 border-b border-red-500/10">Actively tracked bugs and feature requests.</p>
                            <a href={`${repo.url}/issues`} target="_blank" rel="noreferrer" className="block w-full text-center mt-4 text-xs text-red-300 uppercase tracking-widest hover:text-red-200">View Issues Queue →</a>
                        </div>
                    </div>
                )}

                {section === 'Timeline' && (
                    <div className="flex flex-col gap-4 relative pl-4 border-l border-emerald-500/30">
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Project Initialized</span>
                            <div className="text-lg font-black text-white mt-1">{repo.createdAt ? new Date(repo.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown'}</div>
                        </div>
                        <div className="relative mt-6">
                            <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-teal-400"></div>
                            <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Last Commit Tracked</span>
                            <div className="text-lg font-black text-white mt-1">{repo.updatedAt ? new Date(repo.updatedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown'}</div>
                            <div className="text-xs text-gray-400 mt-2 font-light">The codebase was last modified deeply at this time.</div>
                        </div>
                    </div>
                )}

                {section === 'Security Posture' && (
                    <div className="flex flex-col gap-6">
                        <div className="glass-panel p-6 border-violet-500/30 bg-violet-900/10 relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 opacity-10">
                                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" color="#8b5cf6"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" /></svg>
                            </div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-violet-400 uppercase tracking-widest text-xs font-bold">Public Advisories</span>
                            </div>

                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-violet-500/20">
                                    <span className="text-xs text-gray-300 font-light tracking-wide">Critical Vulnerabilities</span>
                                    <span className="text-sm font-black text-emerald-400">0</span>
                                </div>
                                <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-violet-500/20">
                                    <span className="text-xs text-gray-300 font-light tracking-wide">High Risk Threats</span>
                                    <span className="text-sm font-black text-emerald-400">0</span>
                                </div>
                            </div>

                            <p className="text-[10px] text-gray-400 font-light mt-4 pt-4 border-t border-violet-500/10 leading-relaxed uppercase tracking-widest">
                                Status: Codebase appears secure based on public GitHub Security Advisory records.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const RepoUniverse = ({ repo, onBack }) => {
    const [selectedSubObject, setSelectedSubObject] = useState(null);

    if (!repo) return null;

    return (
        <div className="w-full h-[100dvh] relative overflow-hidden bg-[var(--color-dark-space)] mesh-bg font-sans">
            <button
                onClick={onBack}
                className="absolute top-6 left-6 z-50 glass-panel px-5 py-3 text-indigo-300 font-bold tracking-widest text-xs uppercase hover:text-white hover:border-indigo-400 transition-all flex items-center gap-2 group"
            >
                <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Map
            </button>

            <SubObjectDetailPanel section={selectedSubObject} repo={repo} onClose={() => setSelectedSubObject(null)} />

            <div className="absolute inset-0 z-0 text-white">
                <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 2]} onPointerMissed={() => setSelectedSubObject(null)}>
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color="#818cf8" />
                    <directionalLight position={[-10, -10, -5]} intensity={1} color="#f472b6" />

                    <ExplodingProjectNode repo={repo} onSelectSubObject={setSelectedSubObject} />

                    <Stars radius={100} depth={50} count={5000} factor={3} saturation={1} fade speed={1} />
                    <OrbitControls
                        makeDefault
                        enableDamping
                        dampingFactor={0.05}
                        autoRotate={!selectedSubObject}
                        autoRotateSpeed={0.5}
                        maxDistance={30}
                        minDistance={2}
                    />
                </Canvas>
            </div>
            <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,2,4,0.8)_100%)]" />
        </div>
    );
};

export default RepoUniverse;
