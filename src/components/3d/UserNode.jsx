import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export const UserNode = ({ profile }) => {
    const groupRef = useRef();
    const ring1Ref = useRef();
    const ring2Ref = useRef();

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
        }
        if (ring1Ref.current) {
            ring1Ref.current.rotation.x = state.clock.elapsedTime * 0.2;
            ring1Ref.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.x = -state.clock.elapsedTime * 0.3;
            ring2Ref.current.rotation.z = state.clock.elapsedTime * 0.2;
        }
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            {/* Core glowing sphere */}
            <mesh>
                <sphereGeometry args={[1.2, 32, 32]} />
                <meshStandardMaterial
                    color="#ffffff"
                    emissive="#ffffff"
                    emissiveIntensity={0.8}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>

            {/* Orbiting rings */}
            <mesh ref={ring1Ref}>
                <torusGeometry args={[1.8, 0.03, 16, 100]} />
                <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
            </mesh>
            <mesh ref={ring2Ref}>
                <torusGeometry args={[2.4, 0.02, 16, 100]} />
                <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
            </mesh>

            <Html position={[0, -2, 0]} center style={{ pointerEvents: 'none', zIndex: 0 }}>
                <div className="flex flex-col items-center">
                    {profile?.avatar ? (
                        <div className="w-12 h-12 rounded-full border-2 border-indigo-500 p-0.5 shadow-[0_0_15px_rgba(99,102,241,0.5)] bg-black mb-2 overflow-hidden">
                            <img src={profile.avatar} alt={profile.username} className="w-full h-full rounded-full object-cover" />
                        </div>
                    ) : (
                        <div className="w-12 h-12 rounded-full border-2 border-indigo-500 flex items-center justify-center bg-black mb-2 text-white">
                            GH
                        </div>
                    )}
                    <div className="glass-panel px-4 py-1.5 rounded-full border border-indigo-500/30">
                        <span className="text-white font-black tracking-widest uppercase text-sm drop-shadow-md">
                            {profile?.name || profile?.username || 'GitHub User'}
                        </span>
                    </div>
                </div>
            </Html>
        </group>
    );
};
