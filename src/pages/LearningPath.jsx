import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { CameraController, useInteraction } from '../interaction/InteractionManager';

const defaultPathNodes = [
    { title: 'Python', category: 'FOUNDATION', completed: true },
    { title: 'Data Structures', category: 'FOUNDATION', completed: true },
    { title: 'Machine Learning', category: 'CURRENT SKILLS', completed: true },
    { title: 'Deep Learning', category: 'CURRENT SKILLS', completed: false, priority: 'HIGH' },
    { title: 'Transformers', category: 'NEXT SKILLS', completed: false },
    { title: 'LLMs', category: 'NEXT SKILLS', completed: false },
    { title: 'Embeddings', category: 'ADVANCED SKILLS', completed: false },
];

const PathVisualizer = ({ nodes, onNodeClick }) => {
    const curve = new THREE.CatmullRomCurve3(
        nodes.map((_, i) => new THREE.Vector3((i - nodes.length / 2) * 2.5, Math.sin(i) * 2, 0))
    );

    const points = curve.getPoints(100);

    return (
        <group>
            {/* Cinematic Glowing Tube Path */}
            <mesh>
                <tubeGeometry args={[curve, 100, 0.05, 12, false]} />
                <meshStandardMaterial color="#2d3748" emissive="#1a202c" emissiveIntensity={0.5} roughness={0.4} metalness={0.6} />
            </mesh>
            {/* Inner neon core of the tube */}
            <mesh>
                <tubeGeometry args={[curve, 100, 0.02, 8, false]} />
                <meshBasicMaterial color="#00ffff" transparent opacity={0.2} />
            </mesh>

            {nodes.map((node, i) => {
                const point = curve.getPoint(i / (nodes.length - 1));
                const isCompleted = node.completed || node.category === 'FOUNDATION';
                const isCurrent = node.priority === 'HIGH' || node.category === 'CURRENT SKILLS';
                const isNext = node.category === 'NEXT SKILLS';

                return <PathNode key={node.title || node.id || i} node={node} point={point} isCompleted={isCompleted} isCurrent={isCurrent} isNext={isNext} onNodeClick={onNodeClick} />;
            })}
        </group>
    );
};

const PathNode = ({ node, point, isCompleted, isCurrent, isNext, onNodeClick }) => {
    const meshRef = useRef();
    const [hovered, setHover] = useState(false);
    const { focusedObject } = useInteraction();

    const color = isCompleted ? '#00ffff' : isCurrent ? '#f43f5e' : isNext ? '#ff00ff' : '#222233';

    const isFocused = focusedObject === node.title;
    const isDimmed = focusedObject && !isFocused;
    const emissiveInt = isFocused ? 1.2 : (hovered ? 1.0 : (isCompleted || isCurrent || isNext ? 0.8 : 0));
    const opacity = isDimmed ? 0.2 : 1;

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * (hovered ? 2.0 : 0.5);
            meshRef.current.rotation.z += delta * 0.3;

            const targetScale = hovered ? 1.4 : (isFocused ? 1.6 : 1);
            meshRef.current.scale.setScalar(
                THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1)
            );
        }
    });

    const isCore = isCurrent || isNext;

    return (
        <group position={[point.x, point.y, point.z]} onClick={(e) => { e.stopPropagation(); onNodeClick(node.title, [point.x, point.y, point.z]); }} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
            <Float speed={2} rotationIntensity={isCore ? 1.5 : 0.5} floatIntensity={1.2}>
                <group ref={meshRef}>
                    {/* Inner glowing object */}
                    <mesh>
                        {isCompleted ? <icosahedronGeometry args={[0.3, 0]} /> : (isNext ? <octahedronGeometry args={[0.35, 0]} /> : <torusGeometry args={[0.3, 0.1, 16, 32]} />)}
                        <meshStandardMaterial
                            color={color}
                            emissive={color}
                            emissiveIntensity={emissiveInt * 1.5}
                            transparent
                            opacity={opacity}
                            roughness={0.2}
                            metalness={0.8}
                        />
                    </mesh>

                    {/* Outer architectural wire shell */}
                    {isCore && (
                        <mesh scale={1.5}>
                            <icosahedronGeometry args={[0.3, 1]} />
                            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={isDimmed ? 0.1 : 0.8} wireframe />
                        </mesh>
                    )}

                    {/* Atmospheric glow ring for active nodes */}
                    {isCurrent && (
                        <mesh rotation={[Math.PI / 2, 0, 0]}>
                            <torusGeometry args={[0.8, 0.02, 16, 64]} />
                            <meshBasicMaterial color={color} transparent opacity={0.4} />
                        </mesh>
                    )}
                </group>
            </Float>
            <Html position={[0, -0.8, 0]} center style={{ pointerEvents: 'none', zIndex: hovered ? 10 : 1 }}>
                <div className={`transition-opacity duration-500 flex flex-col items-center whitespace-nowrap ${(hovered || isFocused) ? 'opacity-100 scale-125' : (isDimmed ? 'opacity-20' : 'opacity-90')}`}>
                    <div className={`text-xs font-bold tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] ${isCompleted ? 'text-cyan-300' : isCurrent ? 'text-rose-400' : isNext ? 'text-fuchsia-300' : 'text-gray-400'}`}>
                        {node.title} {isCompleted && '✓'}
                    </div>
                    {isCurrent && <div className="text-[8px] bg-rose-500/20 text-rose-300 px-1 mt-1 border border-rose-500/30 rounded">{node.priority === 'HIGH' ? 'HIGH PRIORITY' : 'CURRENT'}</div>}
                </div>
            </Html>
        </group>
    );
};


export default function LearningPath({ roadmap }) {
    const { focusedObject, focusNode, clearFocus } = useInteraction();
    const [goal, setGoal] = useState("I want to become an AI Engineer.");
    const [showPath, setShowPath] = useState(true);

    const hasRoadmap = !!roadmap && roadmap.length > 0;
    const currentNodes = hasRoadmap ? roadmap : defaultPathNodes;

    return (
        <div className="w-full h-full relative flex flex-col items-center pt-24" onClick={clearFocus}>

            <div className={`transition-all duration-500 z-20 flex flex-col items-center w-full max-w-2xl px-6 mb-8 text-center bg-black/40 backdrop-blur-sm p-4 rounded-2xl border border-white/5 ${focusedObject ? 'opacity-0 pointer-events-none absolute' : 'opacity-100'}`}>
                {hasRoadmap ? (
                    <>
                        <h1 className="text-4xl font-bold uppercase tracking-widest text-emerald-400 mb-2">Personalized Roadmap</h1>
                        <p className="text-gray-400 font-light tracking-wider mb-2 text-sm text-center max-w-lg">Based on your integrated intelligence profile, we synthesized a sequence bridging your identified gaps.</p>
                        <p className="text-emerald-400/80 text-xs tracking-widest uppercase">Intelligence Pathway</p>
                    </>
                ) : (
                    <>
                        <h1 className="text-4xl font-bold uppercase tracking-widest neon-text mb-2">My AI Journey</h1>
                        <p className="text-gray-400 font-light tracking-wider mb-6 text-sm text-center">Set your goal and generate a visual path.</p>
                        <div className="flex w-full gap-4">
                            <input
                                type="text"
                                value={goal}
                                onChange={(e) => setGoal(e.target.value)}
                                className="flex-1 glass-panel px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                            />
                            <button className="glow-button glass-panel px-8 py-4 text-cyan-300 font-bold tracking-wider hover:bg-cyan-900/30">
                                GENERATE
                            </button>
                        </div>
                    </>
                )}
            </div>

            <div className={`absolute left-10 top-1/2 transform -translate-y-1/2 w-[400px] transition-all duration-500 z-40 ${focusedObject ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-10 opacity-0 scale-95 pointer-events-none'}`} onClick={e => e.stopPropagation()}>
                {focusedObject && (() => {
                    const selectedNodeData = currentNodes.find(n => n.title === focusedObject);
                    if (!selectedNodeData) return null;
                    return (
                        <div className="glass-panel p-6 border border-cyan-500/50 shadow-[0_0_20px_rgba(0,255,255,0.1)] backdrop-blur-md">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-2xl font-bold text-white mb-1 neon-text">{selectedNodeData.title}</h2>
                                <button onClick={clearFocus} className="text-gray-400 hover:text-white mt-1">✕</button>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-[10px] bg-cyan-900/40 text-cyan-300 px-2 py-1 border border-cyan-800 rounded uppercase">{selectedNodeData.category}</span>
                                {selectedNodeData.priority && <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-1 border border-rose-500/30 rounded uppercase">Priority: {selectedNodeData.priority}</span>}
                            </div>

                            <div className="space-y-4 text-sm text-gray-300 font-light">
                                <div>
                                    <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-1 font-bold">Why</h3>
                                    <p>{selectedNodeData.reason || "Fundamental topic for your developer journey."}</p>
                                </div>

                                <div>
                                    <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-1 font-bold">Prerequisites</h3>
                                    <p>{selectedNodeData.prerequisite || "None"}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-1 font-bold">Estimated Time</h3>
                                        <p>{selectedNodeData.estimatedTime || "4-6 hours"}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-1 font-bold">Related DSA Topics</h3>
                                        <p className="text-cyan-200">{selectedNodeData.dsaTopic || "Varies"}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-1 font-bold">What to Do</h3>
                                    <ul className="list-disc pl-5 mt-1 text-gray-400 space-y-1">
                                        <li>Review {selectedNodeData.title} fundamentals</li>
                                        <li>Solve 3-5 problems on LeetCode</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    );
                })()}
            </div>

            {showPath && (
                <div className="flex-1 w-full relative">
                    <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} />

                        <PathVisualizer nodes={currentNodes} onNodeClick={focusNode} />

                        <OrbitControls makeDefault enableDamping dampingFactor={0.05} autoRotate={!focusedObject} autoRotateSpeed={0.2} enableZoom={true} />
                        <CameraController offset={[0, 0, 8]} damping={0.04} />
                    </Canvas>
                    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500 text-xs tracking-[0.2em] pointer-events-none">
                        DRAG TO EXPLORE YOUR PATH
                    </div>
                </div>
            )}
        </div>
    );
}
