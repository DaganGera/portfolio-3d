import { useState } from 'react'
import { Text } from '@react-three/drei'
import { useStore } from '../../store/useStore'

export function InteractiveTerminal({ position, rotation, projectId, label = "OPEN", color = "#3b82f6" }) {
    const [hovered, setHovered] = useState(false)
    const openProject = useStore((state) => state.openProject)

    return (
        <group position={position} rotation={rotation}>
            {/* Terminal Base */}
            <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.8, 0.8, 0.8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
            </mesh>

            {/* Interactive Screen Panel (Click Target) */}
            <mesh
                position={[0, 1.0, 0]}
                rotation={[-Math.PI / 6, 0, 0]} // Tilted slightly up towards player
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                onClick={(e) => {
                    e.stopPropagation() // Prevent click from bubbling up
                    openProject(projectId)
                }}
                castShadow
            >
                <boxGeometry args={[1.2, 0.8, 0.1]} />
                <meshStandardMaterial
                    color={hovered ? "#ffffff" : "#0f172a"}
                    emissive={hovered ? color : "#000000"}
                    emissiveIntensity={hovered ? 0.8 : 0}
                    roughness={0.1}
                />
            </mesh>

            {/* Screen Glowing Border */}
            <mesh position={[0, 1.0, -0.01]} rotation={[-Math.PI / 6, 0, 0]}>
                <planeGeometry args={[1.3, 0.9]} />
                <meshBasicMaterial color={color} transparent opacity={0.3} />
            </mesh>

            {/* Floating Interaction Prompt / Label */}
            <Text
                position={[0, 1.8, 0]}
                fontSize={0.25}
                color={hovered ? "#ffffff" : color}
                anchorX="center"
                anchorY="bottom"
                outlineWidth={0.01}
                outlineColor="#000000"
            >
                {hovered ? "[CLICK TO INTERACT]" : label}
            </Text>
        </group>
    )
}
