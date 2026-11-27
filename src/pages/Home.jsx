import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// A highly premium cinematic Brain/Orb
const ObsidianOrb = () => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
            <mesh ref={meshRef}>
                <icosahedronGeometry args={[2.5, 64]} />
                <MeshDistortMaterial
                    color="#09090b"
                    emissive="#4338ca"
                    emissiveIntensity={0.2}
                    roughness={0.1}
                    metalness={0.9}
                    distort={0.3}
                    speed={1.5}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                />
            </mesh>

            {/* Elegant outer wireframe shell */}
            <mesh scale={1.15}>
                <icosahedronGeometry args={[2.2, 4]} />
                <meshStandardMaterial
                    color="#818cf8"
                    wireframe
                    transparent
                    opacity={0.15}
                    emissive="#818cf8"
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    );
};

const AtmosphericParticles = () => {
    return (
        <Sparkles
            count={600}
            scale={15}
            size={1.5}
            speed={0.2}
            color="#a78bfa"
            opacity={0.4}
        />
    );
};

const Home = ({ onEnter, onAnalyze }) => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const actionsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(titleRef.current,
            { opacity: 0, y: 40, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 2, delay: 0.2 }
        )
            .fromTo(subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1.5 },
                "-=1.5"
            )
            .fromTo(actionsRef.current.children,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
                "-=1"
            );
    }, []);

    return (
        <div className="w-full h-[100dvh] relative overflow-hidden bg-[var(--color-dark-space)] mesh-bg">
            {/* 3D Scene */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.1} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color="#c084fc" />
                    <directionalLight position={[-10, -10, -5]} intensity={1} color="#3b82f6" />
                    <spotLight position={[0, -5, 5]} intensity={5} color="#818cf8" penumbra={1} />

                    <ObsidianOrb />
                    <AtmosphericParticles />
                    <Stars radius={100} depth={50} count={4000} factor={3} saturation={0.5} fade speed={0.5} />

                    <Environment preset="city" />
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={0.3}
                        minPolarAngle={Math.PI / 2.5}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                </Canvas>
            </div>

            {/* UI Overlay */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-full max-w-5xl px-6 flex flex-col items-center text-center mt-12 pointer-events-auto">

                    <div ref={titleRef} className="mb-6 opacity-0">
                        <div className="text-xs font-bold tracking-[0.3em] text-indigo-400/80 uppercase mb-4">
                            Intelligent Developer Ecosystem
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-gradient-primary leading-tight">
                            AI MINDSPACE
                        </h1>
                    </div>

                    <div ref={subtitleRef} className="max-w-2xl mb-12 opacity-0">
                        <p className="text-xl md:text-2xl font-light text-zinc-300 leading-relaxed mb-4">
                            Explore your skills. Learn dynamically. Build the future.
                        </p>
                        <p className="text-sm md:text-base text-zinc-500 font-light">
                            An immersive 3D universe that synthesizes your open-source contributions and algorithmic prowess into a unified intelligence profile.
                        </p>
                    </div>

                    <div ref={actionsRef} className="flex flex-col gap-6 w-full max-w-lg items-center opacity-100">

                        {/* Primary Actions */}
                        <div className="w-full">
                            <button
                                onClick={onAnalyze}
                                className="w-full glow-button glow-button-primary py-4"
                            >
                                Sync Developer Profiles
                            </button>
                        </div>

                        {/* Secondary Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full pt-4 border-t border-white/5">
                            <button
                                onClick={onEnter}
                                className="flex-1 glass-panel px-6 py-4 text-zinc-200 font-medium tracking-wide text-sm hover:text-white glow-button transition-colors flex items-center justify-center gap-2 group"
                            >
                                <span>Enter Workspace</span>
                                <svg className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity group-hover:translate-x-1 duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                            <button
                                className="flex-1 glass-panel px-6 py-4 text-zinc-400 font-medium tracking-wide text-sm hover:text-white glow-button transition-colors"
                            >
                                View Projects
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Cinematic Vignette Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,2,4,0.8)_100%)]" />
        </div>
    );
};

export default Home;
