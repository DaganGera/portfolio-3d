import { Environment, PerspectiveCamera, ContactShadows, Text, BakeShadows } from '@react-three/drei'
import { Player } from './Player'
import { InteractiveTerminal } from './InteractiveTerminal'

import projectsData from '../../data/projects.json'

// Centralized Theme matching design.md colors
const THEME = {
  bg: '#020617', // slate-950
  floor: '#0f172a', // slate-900
  platform: '#1e293b', // slate-800
  wall: '#0f172a',
  accentHub: '#3b82f6', // blue-500
  accentProjects: '#8b5cf6', // violet-500
  accentSkills: '#14b8a6', // teal-500
  accentCerts: '#f59e0b', // amber-500
  accentResume: '#ec4899', // pink-500
  accentContact: '#ef4444' // red-500
}

function Zone({ position, color, title, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Base platform */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[8, 0.2, 8]} />
        <meshStandardMaterial color={THEME.platform} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Accent Point Light for the Zone */}
      <pointLight position={[0, 3, 0]} color={color} intensity={2.5} distance={15} decay={2} />

      {/* Back Wall for display screens/terminals */}
      <mesh position={[0, 1.6, -3.8]} receiveShadow castShadow>
        <boxGeometry args={[6, 3, 0.4]} />
        <meshStandardMaterial color={THEME.wall} roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Glow frame on wall for placeholder screens */}
      <mesh position={[0, 1.6, -3.59]}>
        <planeGeometry args={[5.8, 2.8]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>

      {/* 3D Text Label */}
      <Text
        position={[0, 2.5, -3.58]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor={color}
      >
        {title}
      </Text>

      {/* Interactive Terminals are now injected manually per zone instance */}
    </group>
  )
}

function Path({ start, end }) {
  const isX = start[2] === end[2];
  const length = isX ? Math.abs(start[0] - end[0]) : Math.abs(start[2] - end[2]);
  const posX = (start[0] + end[0]) / 2;
  const posZ = (start[2] + end[2]) / 2;
  const rotation = isX ? 0 : Math.PI / 2;

  return (
    <group position={[posX, 0.05, posZ]} rotation={[-Math.PI / 2, 0, rotation]}>
      {/* Main Path Material */}
      <mesh receiveShadow>
        <planeGeometry args={[length + 0.5, 2]} />
        <meshStandardMaterial color={THEME.platform} roughness={0.4} metalness={0.5} />
      </mesh>
      {/* Side glowing strips */}
      <mesh position={[0, 1.1, 0.01]}>
        <planeGeometry args={[length, 0.05]} />
        <meshBasicMaterial color={THEME.accentHub} transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, -1.1, 0.01]}>
        <planeGeometry args={[length, 0.05]} />
        <meshBasicMaterial color={THEME.accentHub} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Architecture() {
  return (
    <group>
      {/* Main Dark Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 5]} scale={[1, 1.5, 1]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={THEME.floor} roughness={0.1} metalness={0.6} />
      </mesh>

      {/* Central Hub Pedestal */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[4, 4, 0.2, 64]} />
        <meshStandardMaterial color={THEME.platform} roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Central Hub Glow Ring */}
      <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.8, 4, 64]} />
        <meshBasicMaterial color={THEME.accentHub} transparent opacity={0.8} />
      </mesh>

      {/* Central Hub Label */}
      <Text
        position={[0, 2.5, 0]}
        rotation={[0, 0, 0]}
        fontSize={0.6}
        color="#ffffff"
        outlineWidth={0.03}
        outlineColor={THEME.accentHub}
        anchorX="center"
        anchorY="middle"
      >
        CENTRAL HUB
      </Text>

      {/* Zones surrounding Center */}
      {/* Right / East: Projects Zone */}
      <Zone position={[15, 0, 0]} rotation={[0, -Math.PI / 2, 0]} color={THEME.accentProjects} title="PROJECTS" />

      {/* Dynamic Project Terminals placed inside the Projects Zone */}
      <group position={[15, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {projectsData.map((proj, index) => {
          // Space them out along the back wall of the Projects zone
          const zOffset = (index - 1) * 2.5 // -2.5, 0, 2.5 assuming 3 projects
          return (
            <InteractiveTerminal
              key={proj.id}
              position={[0, 0, -2 + zOffset]} // Offset along the wall
              rotation={[0, 0, 0]}
              color={THEME.accentProjects}
              projectId={proj.id}
              label={proj.title}
            />
          )
        })}
      </group>

      {/* Left / West: Skills Lab */}
      <Zone position={[-15, 0, 0]} rotation={[0, Math.PI / 2, 0]} color={THEME.accentSkills} title="SKILLS" />
      <group position={[-15, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <InteractiveTerminal
          position={[0, 0, -2]}
          rotation={[0, 0, 0]}
          color={THEME.accentSkills}
          projectId="skills"
          label="VIEW SKILLS"
        />
      </group>

      {/* Back / North: Certificates */}
      <Zone position={[0, 0, -15]} rotation={[0, 0, 0]} color={THEME.accentCerts} title="CERTIFICATIONS" />
      <group position={[0, 0, -15]} rotation={[0, 0, 0]}>
        <InteractiveTerminal
          position={[0, 0, -2]}
          rotation={[0, 0, 0]}
          color={THEME.accentCerts}
          projectId="certs"
          label="VIEW GALLERY"
        />
      </group>

      {/* Front / South / Down from Skills: Resume */}
      <Zone position={[-15, 0, 15]} rotation={[0, Math.PI / 2, 0]} color={THEME.accentResume} title="RESUME" />
      <group position={[-15, 0, 15]} rotation={[0, Math.PI / 2, 0]}>
        <InteractiveTerminal
          position={[0, 0, -2]}
          rotation={[0, 0, 0]}
          color={THEME.accentResume}
          projectId="resume"
          label="VIEW RESUME"
        />
      </group>

      {/* Further South from Resume: Contact */}
      <Zone position={[-15, 0, 30]} rotation={[0, Math.PI / 2, 0]} color={THEME.accentContact} title="CONTACT" />
      <group position={[-15, 0, 30]} rotation={[0, Math.PI / 2, 0]}>
        <InteractiveTerminal
          position={[0, 0, -2]}
          rotation={[0, 0, 0]}
          color={THEME.accentContact}
          projectId="contact"
          label="GET IN TOUCH"
        />
      </group>

      {/* Connecting Paths */}
      <Path start={[4, 0, 0]} end={[11, 0, 0]} />
      <Path start={[-4, 0, 0]} end={[-11, 0, 0]} />
      <Path start={[0, 0, -4]} end={[0, 0, -11]} />

      {/* Path connecting Skills to Resume */}
      <Path start={[-15, 0, 4]} end={[-15, 0, 11]} />

      {/* Path connecting Resume to Contact */}
      <Path start={[-15, 0, 19]} end={[-15, 0, 26]} />
    </group>
  )
}

export function World() {
  return (
    <>
      <color attach="background" args={[THEME.bg]} />
      <fog attach="fog" args={[THEME.bg, 10, 60]} />

      {/* Subtle Ambient Lighting */}
      <ambientLight intensity={0.4} />

      {/* Main Directional Light (creates soft shadows) */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.0}
        castShadow
        shadow-mapSize={[1024, 1024]} // Reduced from 2048 for performance
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* Reflected environment lighting */}
      <Environment preset="city" />

      {/* Camera and Player Navigation */}
      <PerspectiveCamera makeDefault fov={55} />
      <Player />

      <Architecture />

      {/* Contact Shadows to ground objects onto the floor - baked once for massive performance gain */}
      <ContactShadows frames={1} position={[0, 0.01, 0]} resolution={512} scale={80} blur={2.5} opacity={0.6} />

      {/* Bake all shadows once on load since the environment is static */}
      <BakeShadows />
    </>
  )
}
