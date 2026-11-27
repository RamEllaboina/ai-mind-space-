import React, { createContext, useState, useCallback } from 'react';

export const InteractionContext = createContext(null);

export const InteractionProvider = ({ children }) => {
    const [focusedObject, setFocusedObject] = useState(null);
    const [hoveredObject, setHoveredObject] = useState(null);
    const [cameraTarget, setCameraTarget] = useState(null);
    const [activeGalaxy, setActiveGalaxy] = useState(null);

    const focusNode = useCallback((nodeData, targetPos) => {
        setFocusedObject(nodeData);
        setCameraTarget(targetPos);
    }, []);

    const clearFocus = useCallback(() => {
        setFocusedObject(null);
        setCameraTarget(null);
    }, []);

    return (
        <InteractionContext.Provider value={{
            focusedObject,
            hoveredObject,
            cameraTarget,
            activeGalaxy,
            setHoveredObject,
            setActiveGalaxy,
            focusNode,
            clearFocus
        }}>
            {children}
        </InteractionContext.Provider>
    );
};
