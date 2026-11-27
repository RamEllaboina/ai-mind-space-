import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getLanguageColor } from '../../utils/languageColors';

export const ConnectionLine = ({ startPosition, endPosition, isSelected, language, opacityLevel }) => {
    const lineRef = useRef();
    const color = getLanguageColor(language);

    const points = useMemo(() => [
        new THREE.Vector3(...startPosition),
        new THREE.Vector3(...endPosition)
    ], [startPosition, endPosition]);

    const lineGeometry = useMemo(() => {
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return geo;
    }, [points]);

    useFrame((state) => {
        if (lineRef.current && isSelected) {
            lineRef.current.material.opacity = (Math.sin(state.clock.elapsedTime * 6) * 0.3 + 0.7) * opacityLevel;
        }
    });

    const activeOpacity = isSelected ? 0.9 * opacityLevel : 0.3 * opacityLevel;

    return (
        <line ref={lineRef} geometry={lineGeometry}>
            <lineBasicMaterial
                color={isSelected ? color : '#3f3f46'}
                transparent
                opacity={activeOpacity}
                linewidth={isSelected ? 3 : 1}
            />
        </line>
    );
};
