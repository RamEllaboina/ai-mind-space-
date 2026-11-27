import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html, Trail, Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { CameraController, useInteraction } from '../interaction/InteractionManager';

// Map related topics to build the neural graph
const relationships = [
    ['Arrays', 'Two Pointers'],
    ['Arrays', 'Sliding Window'],
    ['Arrays', 'Binary Search'],
    ['Arrays', 'Hash Table'],
    ['Hash Table', 'Strings'],
    ['Strings', 'Two Pointers'],
    ['Linked List', 'Two Pointers'],
    ['Trees', 'Binary Tree'],
    ['Binary Tree', 'DFS'],
    ['Binary Tree', 'BFS'],
    ['Graphs', 'DFS'],
    ['Graphs', 'BFS'],
    ['Graphs', 'Union Find'],
    ['Dynamic Programming', 'Backtracking'],
    ['Heap (Priority Queue)', 'Binary Search'],
];

const NodeColor = '#ffa116'; // LeetCode Orange

const TopicNode = ({ topic, onClick, isRelated }) => {
    const groupRef = useRef();
    const [hovered, setHover] = useState(false);
    const { focusedObject } = useInteraction();

    const { easy = 0, medium = 0, hard = 0, score = 0 } = topic;
    const isActive = score > 0;

    const isFocused = focusedObject === topic.name;
    const isFocusedState = isFocused;

    const totalScore = easy + medium + hard;

    // Scale node based on total problems: larger base size (2.5) for "thick, big" look
    const scaleMult = isFocused ? 1.5 : (hovered ? 1.3 : 1);
    const radius = (2.5 + Math.min(totalScore * 0.015, 2.0)) * scaleMult;

    const rEasy = totalScore > 0 ? easy / totalScore : 0;
    const rMed = totalScore > 0 ? medium / totalScore : 0;
    const rHard = totalScore > 0 ? hard / totalScore : 0;

    const thetaEasy = Math.PI * rEasy;
    const thetaMed = Math.PI * rMed;
    const thetaHard = Math.PI * rHard;

    const isDimmed = focusedObject && !isFocusedState && !isRelated;

    // Stronger emissions for vibrant colors
    const emissiveIntensity = isFocusedState ? 1.0 : (hovered ? 0.8 : (isRelated ? 0.7 : (isActive ? 0.4 : 0.2)));
    const opacity = isDimmed ? 0.15 : 1.0;
    const transparentFlag = isDimmed; // Only transparent if dimmed to keep colors thick

    const colorHard = '#ff1a1a'; // Vibrant Red
    const colorMed = '#ffe600'; // Vibrant Yellow
    const colorEasy = '#1a8cff'; // Vibrant Blue

    // Gap visual hack: we just reduce the theta length very slightly if there's an adjacent section
    const gap = 0.05;

    return (
        <group ref={groupRef} position={topic.pos}
            onClick={(e) => { e.stopPropagation(); onClick(topic.name, topic.pos); }}
            onPointerOver={() => { setHover(true); document.body.style.cursor = 'pointer'; }}
            onPointerOut={() => { setHover(false); document.body.style.cursor = 'auto'; }}>

            <Float speed={2} rotationIntensity={0.8} floatIntensity={1.5}>

                <group rotation={[Math.PI / 8, Math.PI / 4, 0]}>
                    {/* EASY SEGMENT - Top (theta starts from 0) */}
                    {easy > 0 && (
                        <mesh>
                            <sphereGeometry args={[radius, 64, 64, 0, Math.PI * 2, 0, Math.max(0.01, thetaEasy - (medium > 0 || hard > 0 ? gap / 2 : 0))]} />
                            <meshStandardMaterial
                                color={colorEasy}
                                emissive={colorEasy}
                                emissiveIntensity={emissiveIntensity}
                                roughness={0.1}
                                metalness={0.8}
                                transparent={transparentFlag}
                                opacity={opacity}
                            />
                        </mesh>
                    )}

                    {/* MEDIUM SEGMENT - Middle */}
                    {medium > 0 && (
                        <mesh>
                            <sphereGeometry args={[radius, 64, 64, 0, Math.PI * 2, thetaEasy + (easy > 0 ? gap / 2 : 0), Math.max(0.01, thetaMed - ((easy > 0 ? gap / 2 : 0) + (hard > 0 ? gap / 2 : 0)))]} />
                            <meshStandardMaterial
                                color={colorMed}
                                emissive={colorMed}
                                emissiveIntensity={emissiveIntensity * 0.9}
                                roughness={0.1}
                                metalness={0.8}
                                transparent={transparentFlag}
                                opacity={opacity}
                            />
                        </mesh>
                    )}

                    {/* HARD SEGMENT - Bottom */}
                    {hard > 0 && (
                        <mesh>
                            <sphereGeometry args={[radius, 64, 64, 0, Math.PI * 2, thetaEasy + thetaMed + (medium > 0 || easy > 0 ? gap / 2 : 0), Math.max(0.01, thetaHard - (medium > 0 || easy > 0 ? gap / 2 : 0))]} />
                            <meshStandardMaterial
                                color={colorHard}
                                emissive={colorHard}
                                emissiveIntensity={emissiveIntensity * 1.1}
                                roughness={0.1}
                                metalness={0.8}
                                transparent={transparentFlag}
                                opacity={opacity}
                            />
                        </mesh>
                    )}

                    {/* Default Core if 0 solved */}
                    {totalScore === 0 && (
                        <mesh>
                            <sphereGeometry args={[radius, 32, 32]} />
                            <meshStandardMaterial
                                color={'#444'}
                                emissive={'#222'}
                                emissiveIntensity={0.5}
                                roughness={0.9}
                                transparent={transparentFlag}
                                opacity={opacity}
                            />
                        </mesh>
                    )}
                </group>

                {/* Outer Wireframe Aura */}
                {(() => {
                    const maxRadius = radius + 0.3;
                    return (
                        <>
                            <mesh scale={maxRadius * 1.3}>
                                <icosahedronGeometry args={[1, 4]} />
                                <meshStandardMaterial
                                    color={isActive ? NodeColor : '#555'}
                                    wireframe
                                    transparent
                                    opacity={opacity * (hovered || isFocusedState ? 0.4 : 0.05)}
                                    emissive={isActive ? NodeColor : '#000'}
                                    emissiveIntensity={0.2}
                                />
                            </mesh>

                            {(isActive && !isDimmed) && (
                                <Sparkles count={Math.min(100, score)} scale={maxRadius * 2.5} size={1.5} color={colorEasy} opacity={0.6} />
                            )}
                        </>
                    );
                })()}
            </Float>

            <Html position={[0, -(radius * 1.5 + 0.6), 0]} center style={{ pointerEvents: 'none', zIndex: hovered ? 10 : 1 }}>
                <div className={`transition-all duration-500 whitespace-nowrap text-xs font-black tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,161,22,0.8)] 
                    ${(hovered || isFocused) ? 'scale-125 text-white opacity-100' :
                        (isDimmed ? 'text-gray-700 opacity-20' :
                            (isRelated ? 'text-[#ffb74d] opacity-90' :
                                (isActive ? 'text-[#ffa116] opacity-80' : 'text-gray-500 opacity-40')))}`}
                >
                    {topic.name}
                </div>
            </Html>
        </group>
    );
};

// Data particles flowing between connected nodes
const NeuralPulse = ({ start, end, active }) => {
    const pulseRef = useRef();
    const progress = useRef(Math.random());

    useFrame((state, delta) => {
        if (!pulseRef.current || !active) return;
        progress.current += delta * 0.4; // Speed of data pulse
        if (progress.current > 1) progress.current = 0;

        pulseRef.current.position.lerpVectors(start, end, progress.current);
    });

    if (!active) return null;

    return (
        <group>
            <Trail
                width={0.2}
                color={NodeColor}
                length={6}
                decay={1.2}
                attenuation={(t) => t * t}
            >
                <mesh ref={pulseRef}>
                    <sphereGeometry args={[0.08, 8, 8]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
                </mesh>
            </Trail>
        </group>
    );
};

const NeuralNetworkConstellation = ({ topics = [], onTopicClick }) => {
    const { focusedObject } = useInteraction();
    const groupRef = useRef();

    useFrame((state) => {
        if (groupRef.current && !focusedObject) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
            groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
        }
    });

    const lines = useMemo(() => {
        return relationships.map(conn => {
            const start = topics.find(t => t.name.toLowerCase() === conn[0].toLowerCase());
            const end = topics.find(t => t.name.toLowerCase() === conn[1].toLowerCase());
            if (start && end) {
                const isRelated = focusedObject && (
                    conn[0].toLowerCase() === focusedObject.toLowerCase() ||
                    conn[1].toLowerCase() === focusedObject.toLowerCase()
                );
                const isActive = (start.score || 0) > 0 && (end.score || 0) > 0;
                const opacity = focusedObject ? (isRelated ? 0.6 : 0.02) : (isActive ? 0.2 : 0.05);
                return {
                    startVec: new THREE.Vector3(...start.pos),
                    endVec: new THREE.Vector3(...end.pos),
                    opacity,
                    isActive
                };
            }
            return null;
        }).filter(Boolean);
    }, [topics, focusedObject]);

    const relatedTopics = useMemo(() => {
        if (!focusedObject) return new Set();
        const related = new Set();
        relationships.forEach(conn => {
            if (conn[0].toLowerCase() === focusedObject.toLowerCase()) related.add(conn[1].toLowerCase());
            if (conn[1].toLowerCase() === focusedObject.toLowerCase()) related.add(conn[0].toLowerCase());
        });
        return related;
    }, [focusedObject]);

    return (
        <group ref={groupRef}>
            {topics.map((topic, index) => (
                <TopicNode key={topic.name || index} topic={topic} onClick={onTopicClick} isRelated={relatedTopics.has(topic.name.toLowerCase())} />
            ))}

            <group>
                {lines.map((line, i) => (
                    <group key={i}>
                        <line>
                            <bufferGeometry>
                                <bufferAttribute attach="attributes-position" count={2} array={new Float32Array([...line.startVec.toArray(), ...line.endVec.toArray()])} itemSize={3} />
                            </bufferGeometry>
                            <lineBasicMaterial color={NodeColor} transparent opacity={line.opacity} />
                        </line>
                        {/* Flowing Data Pulses for active connections */}
                        <NeuralPulse start={line.startVec} end={line.endVec} active={line.isActive && (!focusedObject || line.opacity > 0.1)} />
                    </group>
                ))}
            </group>
        </group>
    );
};

export default function DSAGalaxy({ topics }) {
    const { focusedObject, focusNode, clearFocus } = useInteraction();

    const displayTopics = useMemo(() => {
        if (!topics || topics.length === 0) return [];

        return topics.map((t, i) => {
            // Distribute uniformly on a sphere
            const phi = Math.acos(-1 + (2 * i) / topics.length);
            const theta = Math.sqrt(topics.length * Math.PI) * phi;

            // Increased radius significantly to accommodate larger nodes
            const layoutRadius = 25 + Math.random() * 10;

            return {
                ...t,
                pos: [
                    layoutRadius * Math.cos(theta) * Math.sin(phi),
                    layoutRadius * Math.sin(theta) * Math.sin(phi),
                    layoutRadius * Math.cos(phi) * 0.6 // Flatten the galaxy slightly
                ]
            };
        });
    }, [topics]);

    if (!topics) {
        return (
            <div className="w-full h-[100dvh] flex items-center justify-center bg-[var(--color-dark-space)] mesh-bg">
                <div className="glass-panel p-8 flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-t-[#ffa116] border-white/10 rounded-full animate-spin"></div>
                    <div className="text-[#ffa116] font-bold tracking-widest text-sm uppercase">Mapping DSA Topology...</div>
                </div>
            </div>
        );
    }

    if (topics.length === 0) {
        return (
            <div className="w-full h-[100dvh] flex flex-col items-center justify-center bg-[var(--color-dark-space)] mesh-bg">
                <div className="glass-panel p-10 max-w-lg text-center flex flex-col items-center">
                    <div className="text-[#ffa116] font-black tracking-[0.3em] text-2xl mb-4 uppercase drop-shadow-[0_0_15px_rgba(255,161,22,0.8)]">NEURAL MATRIX DORMANT</div>
                    <div className="text-gray-300 font-light tracking-widest text-xs leading-loose">No topic activity detected in your databanks. Engage with algorithm complexes on LeetCode to spark neural pathways and map the galaxy.</div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-[100dvh] relative bg-[var(--color-dark-space)] mesh-bg font-sans" onClick={clearFocus}>

            <div className="absolute inset-0 z-0 text-white">
                <Canvas camera={{ position: [0, 15, 80], fov: 60 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[0, 0, 0]} intensity={5} color="#ffa116" />
                    <directionalLight position={[20, 20, 10]} intensity={3} color="#ffffff" />
                    <spotLight position={[0, -10, 10]} intensity={6} color="#ffa116" penumbra={1} />

                    <Stars radius={200} depth={50} count={5000} factor={5} saturation={0.8} fade speed={0.5} />

                    <NeuralNetworkConstellation topics={displayTopics} onTopicClick={focusNode} />

                    <OrbitControls
                        makeDefault
                        enableDamping
                        dampingFactor={0.05}
                        autoRotate={!focusedObject}
                        autoRotateSpeed={0.3}
                        enableZoom={true}
                        minDistance={10}
                        maxDistance={150}
                    />
                    <CameraController offset={[0, 0, 20]} damping={0.04} />
                </Canvas>
            </div>

            <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,2,4,0.8)_100%)]" />

            {/* Cinematic Header overlay */}
            <div className="absolute top-10 left-10 pointer-events-none z-20">
                <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-1 bg-[#ffa116] shadow-[0_0_10px_#ffa116]"></div>
                    <h1 className="text-sm font-black tracking-widest text-white uppercase opacity-80">Algorithmic Neural Network</h1>
                </div>
                <h2 className="text-4xl font-black tracking-[0.2em] text-[#ffa116] uppercase drop-shadow-[0_0_15px_rgba(255,161,22,0.5)]">DSA GALAXY</h2>
                <p className="mt-4 text-xs font-light text-gray-300 tracking-widest max-w-sm leading-relaxed border-l border-white/10 pl-4">A topological mapping of your Data Structures and Algorithms cognitive pathways, synthesized directly from your LeetCode problem-solving activity.</p>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400 text-xs tracking-[0.3em] font-bold pointer-events-none z-20 bg-black/40 px-6 py-2 rounded-full border border-white/5 backdrop-blur-md">
                DRAG TO EXPLORE <span className="mx-3 text-[#ffa116]">•</span> CLICK NODE TO ISOLATE
            </div>

            {focusedObject && (() => {
                const selectedTopicData = displayTopics.find(t => t.name === focusedObject);
                if (!selectedTopicData) return null;

                const score = selectedTopicData.score || 0;
                const mastery = score > 100 ? 'EXPERT' : score > 50 ? 'ADVANCED' : score > 20 ? 'INTERMEDIATE' : 'NOVICE';

                return (
                    <div
                        className="absolute right-10 top-1/2 transform -translate-y-1/2 w-96 glass-panel p-8 z-40 animate-in slide-in-from-right-8 duration-300 shadow-[0_0_50px_rgba(255,161,22,0.15)] border-[#ffa116]/30 backdrop-blur-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <button onClick={clearFocus} className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors">✕</button>

                        <div className="text-[10px] text-[#ffa116] font-bold tracking-widest uppercase mb-1">NODE SYNTHESIS</div>
                        <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                            {selectedTopicData.name}
                        </h2>

                        <div className="space-y-6">
                            <div className="bg-black/40 border border-[#ffa116]/20 p-4 rounded-xl">
                                <div className="flex justify-between items-center mb-3">
                                    <div className="text-xs uppercase tracking-widest text-[#ffa116] font-bold">Node Mastery</div>
                                    <div className="text-[10px] uppercase tracking-widest text-green-400 font-black">{mastery}</div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden relative">
                                        <div className="absolute top-0 left-0 h-full bg-[#ffa116] transition-all duration-1000 shadow-[0_0_15px_#ffa116]" style={{ width: `${Math.min(100, (score / 150) * 100)}%` }}></div>
                                    </div>
                                    <div className="text-[#ffa116] text-sm font-black w-8 text-right">{score}</div>
                                </div>
                            </div>

                            <div className="text-xs text-gray-300 font-light leading-relaxed border-l-2 border-white/10 pl-4 py-1">
                                Your cognitive network has successfully processed <strong className="text-white font-bold text-sm tracking-wider">{score}</strong> problems utilizing the <span className="text-[#ffa116] font-bold">{selectedTopicData.name}</span> paradigm.
                            </div>

                            <button className="w-full mt-4 flex items-center justify-center gap-2 glow-button bg-[#ffa116]/10 border border-[#ffa116]/30 py-3 rounded-xl text-[#ffa116] font-bold uppercase tracking-widest text-xs hover:bg-[#ffa116]/20 transition-all shadow-[0_0_20px_rgba(255,161,22,0.1)]">
                                ENTER ALGORITHM MATRIX
                            </button>
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}
