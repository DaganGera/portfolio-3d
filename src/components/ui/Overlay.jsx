import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Modal } from './Modal'

const ZONES = [
    { name: 'Central Hub', position: [0, 1.6, 5] },
    { name: 'Projects', position: [10, 1.6, 0] },
    { name: 'Skills', position: [-10, 1.6, 0] },
    { name: 'Certifications', position: [0, 1.6, -10] },
    { name: 'Resume', position: [-15, 1.6, 10] },
    { name: 'Contact', position: [-15, 1.6, 25] },
]

export function Overlay() {
    const { currentZone, triggerTeleport } = useStore()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between overflow-hidden">
            {/* Header / Orientation */}
            <header className="flex justify-between items-start pointer-events-auto">
                <div>
                    <h1 className="text-2xl font-bold text-white uppercase tracking-wider drop-shadow-lg">
                        Interactive Portfolio
                    </h1>
                    <p className="text-blue-400 font-medium drop-shadow whitespace-nowrap">Current Zone: {currentZone}</p>
                </div>

                {/* Navigation / Teleport Menu */}
                <div className="relative flex flex-col items-end gap-2">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="px-6 py-2 bg-slate-800/80 backdrop-blur border border-slate-600 hover:bg-slate-700 text-white font-medium rounded transition-colors shadow-lg"
                    >
                        {menuOpen ? 'Close Map' : 'Teleport Map'}
                    </button>

                    {menuOpen && (
                        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-lg p-2 flex flex-col gap-2 w-48 shadow-xl animate-in fade-in slide-in-from-top-4">
                            {ZONES.map((zone) => (
                                <button
                                    key={zone.name}
                                    onClick={() => {
                                        triggerTeleport(zone.position)
                                        setMenuOpen(false)
                                    }}
                                    className={`px-4 py-2 text-left rounded text-sm transition-colors ${currentZone === zone.name
                                        ? 'bg-blue-600/50 text-white font-semibold outline-1 outline-blue-400'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                        }`}
                                >
                                    {zone.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </header>

            {/* Footer / Instructions */}
            <footer className="text-center font-mono text-sm text-slate-300 pointer-events-auto bg-slate-900/60 py-2 px-6 rounded-full w-max mx-auto backdrop-blur-sm border border-slate-700/50 shadow-lg mb-4">
                [WASD] Move &nbsp;|&nbsp; [Click] Look Around &nbsp;|&nbsp; [ESC] Free Mouse
            </footer>

            {/* Render Contextual Modal above Overlay Elements */}
            <Modal />
        </div>
    )
}
