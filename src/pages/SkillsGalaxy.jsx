import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { CameraController, useInteraction } from '../interaction/InteractionManager';

const staticSkills = [
    { id: 'python', label: 'Python', pos: [0, 3, 0], group: 'core', score: 80 },
    { id: 'ml', label: 'Machine Learning', pos: [2, 4, 1], group: 'ai', score: 90 },
    { id: 'dl', label: 'Deep Learning', pos: [4, 5, 0], group: 'ai', score: 70 },
    { id: 'rag', label: 'RAG', pos: [6, 4, -1], group: 'ai', score: 65 },
    { id: 'llm', label: 'LLMs', pos: [5, 6, 1], group: 'ai', score: 85 },
    { id: 'js', label: 'JavaScript', pos: [-3, 1, 0], group: 'web', score: 75 },
    { id: 'react', label: 'React', pos: [-5, 0, 1], group: 'web', score: 60 },
    { id: 'three', label: 'Three.js', pos: [-6, -2, 0], group: 'web', score: 55 },
    { id: 'node', label: 'Node.js', pos: [-2, -2, -1], group: 'backend', score: 65 },
    { id: 'fast', label: 'FastAPI', pos: [1, 1, -2], group: 'backend', score: 60 },
    { id: 'mongo', label: 'MongoDB', pos: [-1, -4, -2], group: 'backend', score: 50 },
    { id: 'git', label: 'Git', pos: [0, -2, 3], group: 'tools', score: 50 }
];

const staticConnections = [
    ['python', 'ml'], ['ml', 'dl'], ['dl', 'rag'], ['rag', 'llm'],
    ['js', 'react'], ['react', 'three'], ['js', 'node'], ['node', 'mongo'],
    ['python', 'fast'], ['fast', 'mongo']
];

const groupColors = {
    core: '#00ffff',
    ai: '#ff00ff',
    web: '#00ffaa',
    backend: '#ffaa00',
    tools: '#aaaaaa'
};

const SkillNode = ({ skill, onClick, isRelated }) => {
    const [hovered, setHover] = React.useState(false);
    const meshRef = useRef();
    const groupRef = useRef();
    const { focusedObject } = useInteraction();

    const floatParams = useMemo(() => ({
        speed: 1 + Math.random(),
        offset: Math.random() * Math.PI * 2,
        amplitude: 0.1 + Math.random() * 0.15
    }), []);

    useFrame((state, delta) => {
        if (meshRef.current && groupRef.current) {
            meshRef.current.rotation.x += delta * (hovered ? 1.5 : 0.5);
            meshRef.current.rotation.y += delta * (hovered ? 2.0 : 0.8);

            groupRef.current.position.y = skill.pos[1] + Math.sin(state.clock.elapsedTime * floatParams.speed + floatParams.offset) * floatParams.amplitude;

            const isFocused = focusedObject === skill.id;
            const targetScale = hovered ? 1.5 : (isFocused ? 1.8 : 1);
            meshRef.current.scale.setScalar(
                THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1)
            );
        }
    });

    const getGeometry = (group, score) => {
        const size = Math.max(0.2, (score || 50) / 200);
        switch (group) {
            case 'core': return <icosahedronGeometry args={[size, 0]} />;
            case 'ai': return <dodecahedronGeometry args={[size, 0]} />;
            case 'web': return <octahedronGeometry args={[size, 0]} />;
            case 'backend': return <boxGeometry args={[size * 1.2, size * 1.2, size * 1.2]} />;
            default: return <tetrahedronGeometry args={[size * 1.2, 0]} />;
        }
    };

    const isFocused = focusedObject === skill.id;
    const isDimmed = focusedObject && !isFocused && !isRelated;

    const color = groupColors[skill.group] || groupColors.tools;
    const materialOpacity = isDimmed ? 0.2 : 0.9;
    const emissiveInt = isFocused ? 1.2 : (hovered ? 1.0 : (isRelated ? 0.6 : 0.3));

    return (
        <group ref={groupRef} position={skill.pos}
            onClick={(e) => { e.stopPropagation(); onClick(skill.id, skill.pos); }}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}>
            <group ref={meshRef}>
                {/* Solid Glass Inner Core */}
                <mesh>
                    {getGeometry(skill.group, skill.score)}
                    <meshPhysicalMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={emissiveInt}
                        metalness={0.9}
                        roughness={0.1}
                        clearcoat={1.0}
                        clearcoatRoughness={0.1}
                        transmission={0.5} // Add cinematic glass effect
                        thickness={1.5}
                        transparent
                        opacity={materialOpacity}
                    />
                </mesh>

                {/* Wireframe Outer Shell */}
                <mesh scale={1.3}>
                    {getGeometry(skill.group, skill.score)}
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={emissiveInt * 0.5}
                        wireframe
                        transparent
                        opacity={isDimmed ? 0.05 : 0.3}
                    />
                </mesh>

                {/* Orbital Scanning Ring */}
                {(!isDimmed) && (
                    <mesh rotation={[Math.PI / 3, 0, 0]} scale={1.8}>
                        <torusGeometry args={[Math.max(0.2, (skill.score || 50) / 200), 0.02, 16, 64]} />
                        <meshBasicMaterial color={color} transparent opacity={0.6} />
                    </mesh>
                )}
            </group>
            <Html position={[0, -0.6, 0]} center style={{ pointerEvents: 'none', zIndex: hovered ? 10 : 1 }}>
                <div className={`text-xs font-medium tracking-wider whitespace-nowrap drop-shadow-md transition-all duration-300 ${(hovered || isFocused) ? 'scale-125 text-white opacity-100' : (isDimmed ? 'text-gray-600 opacity-20' : (isRelated ? 'text-gray-100 opacity-90' : 'text-gray-300 opacity-80'))}`}>
                    {skill.label}
                </div>
            </Html>
        </group>
    );
};

const Constellation = ({ displaySkills = [], displayConnections = [], onSkillClick }) => {
    const { focusedObject } = useInteraction();
    const groupRef = useRef();

    useFrame(() => {
        if (groupRef.current && !focusedObject) {
            groupRef.current.rotation.y += 0.001;
            groupRef.current.rotation.x += 0.0005;
        }
    });

    const lines = useMemo(() => {
        return displayConnections.map(conn => {
            const start = displaySkills.find(s => s.id === conn[0]);
            const end = displaySkills.find(s => s.id === conn[1]);
            if (start && end) {
                const isRelated = focusedObject && (conn[0] === focusedObject || conn[1] === focusedObject);
                const opacity = focusedObject ? (isRelated ? 0.6 : 0.05) : 0.2;
                return { pts: [new THREE.Vector3(...start.pos), new THREE.Vector3(...end.pos)], opacity };
            }
            return null;
        }).filter(Boolean);
    }, [displayConnections, displaySkills, focusedObject]);

    const relatedTopics = useMemo(() => {
        if (!focusedObject) return new Set();
        const related = new Set();
        displayConnections.forEach(conn => {
            if (conn[0] === focusedObject) related.add(conn[1]);
            if (conn[1] === focusedObject) related.add(conn[0]);
        });
        return related;
    }, [focusedObject, displayConnections]);

    return (
        <group ref={groupRef}>
            {displaySkills.map((skill, index) => (
                <SkillNode key={skill.id || index} skill={skill} onClick={onSkillClick} isRelated={relatedTopics.has(skill.id)} />
            ))}

            <group>
                {lines.map((line, i) => (
                    <line key={i}>
                        <bufferGeometry>
                            <bufferAttribute attach="attributes-position" count={2} array={new Float32Array([...line.pts[0].toArray(), ...line.pts[1].toArray()])} itemSize={3} />
                        </bufferGeometry>
                        <lineBasicMaterial color="#ffffff" transparent opacity={line.opacity} />
                    </line>
                ))}
            </group>
        </group>
    );
};

export default function SkillsGalaxy({ skills }) {
    const { focusedObject, focusNode, clearFocus } = useInteraction();

    const { displaySkills, displayConnections } = useMemo(() => {
        if (!skills || skills.length === 0) {
            return { displaySkills: staticSkills, displayConnections: staticConnections };
        }

        const mappedSkills = skills.map((s, i) => {
            const phi = Math.acos(-1 + (2 * i) / skills.length);
            const theta = Math.sqrt(skills.length * Math.PI) * phi;
            const radius = 4 + Math.random() * 3;

            let group = 'tools';
            if (s.category === 'Programming' || s.name === 'Java') group = 'core';
            else if (s.category === 'AI / ML' || s.category === 'Domain') group = 'ai';
            else if (s.category === 'Web Development' || s.category === 'Frontend') group = 'web';
            else if (s.category === 'Backend') group = 'backend';

            return {
                id: s.name.toLowerCase().replace(/ /g, '-'),
                label: s.name,
                pos: [
                    radius * Math.cos(theta) * Math.sin(phi),
                    radius * Math.sin(theta) * Math.sin(phi),
                    radius * Math.cos(phi)
                ],
                group,
                score: s.score || 50,
                repositories: s.repositories
            };
        });

        // Create random connections for dynamic ones to make it look like a constellation
        const mappedConnections = [];
        for (let i = 0; i < mappedSkills.length; i++) {
            if (i > 0) {
                // connect to a previous node
                const prev = Math.floor(Math.random() * i);
                mappedConnections.push([mappedSkills[i].id, mappedSkills[prev].id]);
            }
        }

        return { displaySkills: mappedSkills, displayConnections: mappedConnections };
    }, [skills]);

    return (
        <div className="w-full h-full relative" onClick={clearFocus}>
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <ambientLight intensity={1} />
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
                <Constellation displaySkills={displaySkills} displayConnections={displayConnections} onSkillClick={focusNode} />
                <OrbitControls makeDefault enableDamping dampingFactor={0.05} autoRotate={!focusedObject} autoRotateSpeed={0.5} enableZoom={true} minDistance={5} maxDistance={100} zoomSpeed={1.2} />
                <CameraController offset={[0, 0, 8]} damping={0.04} />
            </Canvas>

            <div className="absolute top-8 right-10 pointer-events-none text-right">
                <h1 className="text-4xl font-bold tracking-widest neon-text opacity-80 uppercase mb-2">Skills Galaxy</h1>
                <p className="text-sm text-gray-400 max-w-xs ml-auto">A 3D constellation representing technical skills and their interconnected domains.</p>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500 text-xs tracking-[0.2em] pointer-events-none">
                DRAG TO ROTATE • CLICK SKILL TO INSPECT
            </div>

            {focusedObject && (() => {
                const selectedSkillData = displaySkills.find(s => s.id === focusedObject);
                if (!selectedSkillData) return null;
                return (
                    <div className="absolute left-10 top-1/2 transform -translate-y-1/2 w-80 glass-panel p-6 z-40 shadow-2xl backdrop-blur-md" onClick={e => e.stopPropagation()}>
                        <button onClick={clearFocus} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ color: groupColors[selectedSkillData.group] || groupColors.tools }}>
                            {selectedSkillData.label}
                        </h2>
                        <div className="text-xs uppercase tracking-widest text-gray-400 mb-4">{selectedSkillData.group} Technology</div>

                        <div className="space-y-3">
                            <div>
                                <div className="text-xs text-gray-500 mb-1">GitHub Activity Score</div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                    <div className="h-full rounded-full transition-all" style={{ width: `${selectedSkillData.score}%`, backgroundColor: groupColors[selectedSkillData.group] || groupColors.tools }}></div>
                                </div>
                            </div>
                            {selectedSkillData.repositories !== undefined && (
                                <div className="text-sm font-light text-gray-300">
                                    Found in <strong className="text-white">{selectedSkillData.repositories}</strong> repositories.
                                </div>
                            )}
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}
