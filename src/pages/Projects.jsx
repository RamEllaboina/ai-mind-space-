import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { CameraController, useInteraction } from '../interaction/InteractionManager';
import { GitBranch, ExternalLink } from 'lucide-react';

// Dynamic projects provided from App state

const ProjectPlanet = ({ project, onClick }) => {
    const meshRef = useRef();
    const groupRef = useRef();
    const [hovered, setHover] = useState(false);
    const { focusedObject } = useInteraction();

    const floatParams = React.useMemo(() => ({
        speed: 0.8 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2,
        amplitude: 0.2 + Math.random() * 0.2
    }), []);

    useFrame((state) => {
        if (meshRef.current && groupRef.current) {
            meshRef.current.rotation.y += project.isRecommended ? 0.01 : 0.005;
            meshRef.current.rotation.x += 0.002;

            groupRef.current.position.y = project.pos[1] + Math.sin(state.clock.elapsedTime * floatParams.speed + floatParams.offset) * floatParams.amplitude;

            const isFocused = focusedObject === project.id;
            const targetScale = hovered ? 1.1 : (isFocused ? 1.2 : 1);
            meshRef.current.scale.setScalar(
                THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1)
            );
        }
    });

    const isFocused = focusedObject === project.id;
    const isDimmed = focusedObject && !isFocused;
    const materialOpacity = isDimmed ? 0.2 : 0.9;
    const emissiveInt = isFocused ? 1.0 : (hovered ? 0.8 : (project.isRecommended ? 0.6 : 0.2));

    return (
        <group ref={groupRef} position={project.pos} onClick={(e) => { e.stopPropagation(); onClick(project.id, project.pos); }} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
            <group ref={meshRef}>
                {project.isRecommended ? (
                    <>
                        <mesh scale={1.2}>
                            <octahedronGeometry args={[1, 0]} />
                            <meshPhysicalMaterial color={project.color} emissive={project.color} emissiveIntensity={emissiveInt} transmission={0.9} thickness={0.5} roughness={0.1} metalness={1} transparent opacity={materialOpacity} />
                        </mesh>
                        <mesh scale={1.5}>
                            <octahedronGeometry args={[1, 0]} />
                            <meshStandardMaterial color={project.color} emissive={project.color} emissiveIntensity={emissiveInt * 0.5} wireframe transparent opacity={isDimmed ? 0.05 : 0.4} />
                        </mesh>
                        {(!isDimmed) && (
                            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                                <torusGeometry args={[1.8, 0.02, 16, 64]} />
                                <meshBasicMaterial color={project.color} transparent opacity={0.7} />
                            </mesh>
                        )}
                    </>
                ) : (
                    <>
                        <mesh>
                            <cylinderGeometry args={[0.8, 0.8, 1.5, 6]} />
                            <meshStandardMaterial color={project.color} emissive={project.color} emissiveIntensity={emissiveInt} roughness={0.2} metalness={0.8} transparent opacity={materialOpacity} wireframe={!hovered && !isFocused} />
                        </mesh>
                        {(!isDimmed && (hovered || isFocused)) && (
                            <mesh scale={0.6}>
                                <sphereGeometry args={[1, 32, 32]} />
                                <meshStandardMaterial color={project.color} emissive={project.color} emissiveIntensity={emissiveInt} roughness={0.1} metalness={0.9} />
                            </mesh>
                        )}
                    </>
                )}
            </group>
            <Html position={[0, -2, 0]} center style={{ pointerEvents: 'none' }}>
                <div className={`transition-opacity duration-300 whitespace-nowrap text-lg font-bold tracking-widest ${(hovered || isFocused) ? (project.isRecommended ? 'opacity-100 text-fuchsia-300 drop-shadow-[0_0_10px_rgba(255,0,255,1)]' : 'opacity-100 text-white drop-shadow-[0_0_10px_rgba(255,255,255,1)]') : (isDimmed ? 'opacity-20 text-gray-500' : 'opacity-70 text-gray-400')}`}>
                    {project.isRecommended && "✨ "}{project.name || project.title}
                </div>
            </Html>
        </group>
    );
};

const Projects = ({ projects = [], recommendedProjects = [] }) => {
    const { focusedObject, focusNode, clearFocus } = useInteraction();

    const allProjects = [
        ...projects.map(p => ({ ...p, isRecommended: false, id: p.name })),
        ...recommendedProjects.map((p, i) => ({ ...p, isRecommended: true, id: `rec-${i}`, name: p.title }))
    ];

    // Map projects to positions and colors if they don't have them
    const displayProjects = allProjects.map((p, i) => {
        const phi = Math.acos(-1 + (2 * i) / allProjects.length);
        const theta = Math.sqrt(allProjects.length * Math.PI) * phi;
        const radius = 6 + (Math.random() * 4);
        return {
            ...p,
            pos: p.pos || [
                radius * Math.cos(theta) * Math.sin(phi),
                radius * Math.sin(theta) * Math.sin(phi),
                radius * Math.cos(phi)
            ],
            color: p.color || (p.isRecommended ? '#ff00ff' : `hsl(${(i * 360) / Math.max(allProjects.length, 1)}, 70%, 70%)`)
        };
    });

    return (
        <div className="w-full h-full relative" onClick={clearFocus}>
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

                {displayProjects.map(proj => (
                    <ProjectPlanet key={proj.id} project={proj} onClick={focusNode} />
                ))}

                <OrbitControls makeDefault enableDamping dampingFactor={0.05} enableZoom={true} minDistance={5} maxDistance={100} autoRotate={!focusedObject} autoRotateSpeed={0.3} />
                <CameraController offset={[0, 1, 10]} damping={0.05} />
            </Canvas>

            <div className={`absolute left-10 top-1/2 transform -translate-y-1/2 w-96 transition-all duration-500 z-40 ${focusedObject ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-10 opacity-0 scale-95 pointer-events-none'}`} onClick={e => e.stopPropagation()}>
                {focusedObject && (() => {
                    const selectedProjectData = displayProjects.find(p => p.id === focusedObject);
                    if (!selectedProjectData) return null;
                    return (
                        <div className="glass-panel p-8 shadow-2xl backdrop-blur-md">
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-3xl font-bold text-white mb-2 neon-text">{selectedProjectData.name}</h2>
                                <button onClick={clearFocus} className="text-gray-400 hover:text-white mt-1">✕</button>
                            </div>

                            {selectedProjectData.isRecommended ? (
                                <div className="text-gray-300 font-light mb-6">
                                    <h3 className="text-fuchsia-400 text-sm uppercase tracking-widest mb-1">Why Recommended</h3>
                                    <p className="mb-4">{selectedProjectData.whyRecommended}</p>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <h3 className="text-fuchsia-400 text-xs uppercase tracking-widest mb-1">Difficulty</h3>
                                            <p className="text-sm">{selectedProjectData.difficulty}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-fuchsia-400 text-xs uppercase tracking-widest mb-1">Estimated Time</h3>
                                            <p className="text-sm">{selectedProjectData.estimatedTime}</p>
                                        </div>
                                    </div>

                                    <h3 className="text-fuchsia-400 text-sm uppercase tracking-widest mb-1">Skills You Have</h3>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {selectedProjectData.skillsUserHas?.map(s => <span key={s} className="bg-green-900/40 text-green-300 text-xs px-2 py-1 rounded border border-green-800">{s}</span>)}
                                    </div>

                                    <h3 className="text-fuchsia-400 text-sm uppercase tracking-widest mb-1">Skills to Learn</h3>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {selectedProjectData.skillsUserNeedsToLearn?.map(s => <span key={s} className="bg-red-900/40 text-red-300 text-xs px-2 py-1 rounded border border-red-800">{s}</span>)}
                                    </div>
                                    <h3 className="text-fuchsia-400 text-sm uppercase tracking-widest mb-1">Related DSA</h3>
                                    <div className="flex gap-2">
                                        {selectedProjectData.relatedDsa?.map(s => <span key={s} className="text-cyan-300 text-xs">{s}</span>)}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="text-gray-300 font-light mb-6">
                                        <h3 className="text-cyan-400 text-sm uppercase tracking-widest mb-1">Overview</h3>
                                        <p className="mb-4">{selectedProjectData.description || selectedProjectData.desc}</p>

                                        <h3 className="text-cyan-400 text-sm uppercase tracking-widest mb-1">Details</h3>
                                        <ul className="text-sm space-y-1 mb-4">
                                            <li><strong className="text-gray-400">Category:</strong> {selectedProjectData.category}</li>
                                            <li><strong className="text-gray-400">Main Language:</strong> {selectedProjectData.language || selectedProjectData.tech}</li>
                                            <li><strong className="text-gray-400">Stars:</strong> {selectedProjectData.stars || 0}</li>
                                            <li><strong className="text-gray-400">Forks:</strong> {selectedProjectData.forks || 0}</li>
                                            <li><strong className="text-gray-400">Last Updated:</strong> {new Date(selectedProjectData.updatedAt || Date.now()).toLocaleDateString()}</li>
                                        </ul>
                                    </div>

                                    <div className="flex gap-4">
                                        <a href={selectedProjectData.url} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 glow-button bg-white/10 hover:bg-white/20 border border-white/20 py-2 rounded text-sm text-white transition-all text-center">
                                            <GitBranch size={16} /> VIEW ON GITHUB
                                        </a>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })()}
            </div>

            <div className="absolute top-8 left-10 pointer-events-none">
                <h1 className="text-4xl font-bold tracking-widest text-white opacity-50 uppercase">Project Universe</h1>
            </div>
        </div>
    );
};

export default Projects;
