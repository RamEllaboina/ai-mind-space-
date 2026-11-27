import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { getLanguageColor } from '../../utils/languageColors';

export const RepositoryNode = ({ repo, position, isSelected, onClick, showLabels, sizeMultiplier }) => {
    const meshRef = useRef();
    const groupRef = useRef();
    const [hovered, setHover] = useState(false);
    const color = getLanguageColor(repo.language);

    useFrame((state) => {
        if (meshRef.current) {
            const targetScale = isSelected ? 1.5 * sizeMultiplier : (hovered ? 1.3 * sizeMultiplier : 1 * sizeMultiplier);
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
            if (isSelected) meshRef.current.rotation.y += 0.02;
            else if (hovered) meshRef.current.rotation.y += 0.01;
        }
        if (groupRef.current && isSelected) {
            // gentle bounce when selected
            groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 4) * 0.2;
        } else if (groupRef.current) {
            groupRef.current.position.lerp(new THREE.Vector3(...position), 0.1);
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <group
                ref={meshRef}
                onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
                onPointerOut={(e) => { e.stopPropagation(); setHover(false); document.body.style.cursor = 'auto'; }}
                onClick={(e) => { e.stopPropagation(); onClick(repo); }}
                scale={[0.55, 0.55, 0.55]} // Lightly increased scale
            >
                <mesh>
                    <dodecahedronGeometry args={[0.75, 0]} />
                    <meshPhysicalMaterial
                        color={color}
                        transmission={0.9}
                        thickness={2}
                        roughness={0.1}
                        clearcoat={1}
                        metalness={0.1}
                        attenuationColor={color}
                        attenuationDistance={1}
                    />
                </mesh>

                {/* Intense Inner Glowing Core piercing the dark glass */}
                <mesh>
                    <icosahedronGeometry args={[0.45, 0]} />
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={isSelected ? 4 : (hovered ? 3 : 1.5)}
                        wireframe={false}
                    />
                </mesh>

                {/* Thick Heavy Orbital Tracking Rings */}
                <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
                    <torusGeometry args={[1.0, 0.06, 16, 64]} />
                    <meshStandardMaterial color={color} transparent opacity={isSelected ? 0.9 : (hovered ? 0.7 : 0.4)} />
                </mesh>
                <mesh rotation={[-Math.PI / 3, -Math.PI / 4, 0]}>
                    <torusGeometry args={[1.0, 0.06, 16, 64]} />
                    <meshStandardMaterial color={color} transparent opacity={isSelected ? 0.9 : (hovered ? 0.7 : 0.4)} />
                </mesh>
            </group>

            {(showLabels || hovered || isSelected) && (
                <Html position={[0, -1.2 * sizeMultiplier, 0]} center zIndexRange={[100, 0]} style={{ pointerEvents: 'none' }}>
                    <div className={`transition-all duration-300 glass-panel border px-3 py-2 rounded-xl whitespace-nowrap flex flex-col items-center ${isSelected ? 'scale-110 border-white/40 shadow-xl opacity-100 z-50' : 'scale-100 opacity-90 border-white/10 z-10'}`} style={{ backgroundColor: 'rgba(5, 5, 10, 0.75)' }}>
                        <div className="text-white font-bold text-xs tracking-wider mb-1 px-1">{repo.name}</div>
                        <div className="flex gap-3 text-[10px] text-gray-300 font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                            <span className="flex items-center gap-1"><span style={{ color }}>●</span> {repo.language || 'Unknown'}</span>
                            <span className="flex items-center gap-1">★ {repo.stars}</span>
                            <span className="flex items-center gap-1">⑂ {repo.forks}</span>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
};
