import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const MOVE_SPEED = 6.0
const PLAYER_HEIGHT = 1.6
// Zone walls are located at world coordinate ~18.8
// Increasing bounds to 45 to allow player to reach the Contact zone at Z=30
const BOUNDS = 45.0

const direction = new THREE.Vector3()
const frontVector = new THREE.Vector3()
const sideVector = new THREE.Vector3()
const camDir = new THREE.Vector3()
const camRight = new THREE.Vector3()

export function Player() {
    const { camera } = useThree()
    const controlsRef = useRef()
    const isModalOpen = useStore((state) => state.isModalOpen)
    const showWelcome = useStore((state) => state.showWelcome)

    // Track WASD input state
    const [movement, setMovement] = useState({
        forward: false,
        backward: false,
        left: false,
        right: false,
    })

    useEffect(() => {
        const handleKeyDown = (e) => {
            switch (e.code) {
                case 'KeyW':
                case 'ArrowUp':
                    setMovement((m) => ({ ...m, forward: true })); break;
                case 'KeyS':
                case 'ArrowDown':
                    setMovement((m) => ({ ...m, backward: true })); break;
                case 'KeyA':
                case 'ArrowLeft':
                    setMovement((m) => ({ ...m, left: true })); break;
                case 'KeyD':
                case 'ArrowRight':
                    setMovement((m) => ({ ...m, right: true })); break;
            }
        }
        const handleKeyUp = (e) => {
            switch (e.code) {
                case 'KeyW':
                case 'ArrowUp':
                    setMovement((m) => ({ ...m, forward: false })); break;
                case 'KeyS':
                case 'ArrowDown':
                    setMovement((m) => ({ ...m, backward: false })); break;
                case 'KeyA':
                case 'ArrowLeft':
                    setMovement((m) => ({ ...m, left: false })); break;
                case 'KeyD':
                case 'ArrowRight':
                    setMovement((m) => ({ ...m, right: false })); break;
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('keyup', handleKeyUp)

        // Initial first-person camera placement near the focal center
        camera.position.set(0, PLAYER_HEIGHT, 5)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('keyup', handleKeyUp)
        }
    }, [camera])

    useFrame((state, delta) => {
        if (isModalOpen || showWelcome) return // Halt movement processing when interacting or initial boot

        // Process movement intent
        frontVector.set(0, 0, Number(movement.backward) - Number(movement.forward))
        sideVector.set(Number(movement.left) - Number(movement.right), 0, 0)

        direction.subVectors(frontVector, sideVector)

        if (direction.lengthSq() > 0) {
            direction.normalize()
        }

        direction.multiplyScalar(MOVE_SPEED * delta)

        // Isolate 2D movement direction relative to camera facing
        camera.getWorldDirection(camDir)
        camDir.y = 0
        camDir.normalize()

        camRight.crossVectors(camera.up, camDir).normalize()

        // Project unconstrained potential position
        const nextX = camera.position.x + (camDir.x * -direction.z) + (camRight.x * -direction.x)
        const nextZ = camera.position.z + (camDir.z * -direction.z) + (camRight.z * -direction.x)

        // Apply basic AABB (Axis-Aligned Bounding Box) collision to keep player inside walls
        camera.position.x = Math.max(-BOUNDS, Math.min(BOUNDS, nextX))
        camera.position.z = Math.max(-BOUNDS, Math.min(BOUNDS, nextZ))

        // Enforce fixed camera height for smooth, grounded first-person experience
        camera.position.y = PLAYER_HEIGHT
    })

    const clearTeleport = useStore((state) => state.clearTeleport)
    const teleportTarget = useStore((state) => state.teleportTarget)

    // Handle Instant Teleportation
    useEffect(() => {
        if (teleportTarget) {
            camera.position.set(teleportTarget[0], teleportTarget[1], teleportTarget[2])
            clearTeleport()
        }
    }, [teleportTarget, camera, clearTeleport])

    // Auto-unlock pointer when modal or welcome screen opens
    useEffect(() => {
        if ((isModalOpen || showWelcome) && controlsRef.current && controlsRef.current.isLocked) {
            controlsRef.current.unlock()
        }
    }, [isModalOpen, showWelcome])

    return (
        <PointerLockControls
            ref={controlsRef}
            pointerSpeed={0.6} // Reduced sensitivity to favor comfortable exploration
            // Only allow locking if the modal and welcome are closed
            makeDefault={!isModalOpen && !showWelcome}
        />
    )
}
