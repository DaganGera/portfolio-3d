import { Canvas } from '@react-three/fiber'
import { World } from './components/canvas/World'
import { Overlay } from './components/ui/Overlay'

export default function App() {
  return (
    <div className="w-full h-full relative">
      {/* 3D Canvas Layer */}
      <Canvas
        shadows
        className="block bg-slate-900 absolute top-0 left-0 w-full h-full"
      >
        <World />
      </Canvas>

      {/* 2D UI Overlay Layer */}
      <Overlay />
    </div>
  )
}
