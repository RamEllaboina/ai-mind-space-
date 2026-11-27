import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInteraction } from './useInteraction';

export const CameraController = ({ offset = [0, 1, 6], damping = 0.04 }) => {
    const { cameraTarget } = useInteraction();
    const idleTime = useRef(0);
    const mousePos = useRef(new THREE.Vector2());

    useEffect(() => {
        const handleMouseMove = (e) => {
            idleTime.current = 0;
            mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useFrame((state, delta) => {
        const controls = state.controls;
        idleTime.current += delta;

        // Subtle Parallax (always applied slightly)
        const parallaxX = mousePos.current.x * 0.5;
        const parallaxY = mousePos.current.y * 0.5;

        if (cameraTarget) {
            const targetVec = new THREE.Vector3(...cameraTarget);

            if (controls) {
                // Smoothly look at target
                controls.target.lerp(targetVec, 0.05);

                // Move camera smoothly closer to target
                // Calculate direction vector from target to current camera
                const dir = state.camera.position.clone().sub(targetVec).normalize();

                // Default Focus distance
                const focusDist = offset[2];

                const idealPos = targetVec.clone().add(dir.multiplyScalar(focusDist));
                // Add vertical offset
                idealPos.y += offset[1];

                // Add tiny parallax
                idealPos.x += parallaxX;
                idealPos.y += parallaxY;

                state.camera.position.lerp(idealPos, damping);
            } else {
                // Manual lookAt if no orbit controls (fallback)
                const idealPos = targetVec.clone().add(new THREE.Vector3(...offset));
                state.camera.position.lerp(idealPos, damping);

                // To smoothly rotate, we quaternion slerp
                const dummy = new THREE.Object3D();
                dummy.position.copy(state.camera.position);
                dummy.lookAt(targetVec);
                state.camera.quaternion.slerp(dummy.quaternion, 0.05);
            }
        } else {
            // Idle logic (no specific target)
            if (idleTime.current > 3 && controls) {
                // Extremely subtle cinematic drift handled by OrbitControls autoRotate, 
                // but we can add subtle bobbing here.
                state.camera.position.y += Math.sin(state.clock.elapsedTime * 0.5) * 0.002;
            }
        }
    });

    return null;
};
