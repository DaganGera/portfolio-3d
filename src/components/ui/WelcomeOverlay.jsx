import { useStore } from '../../store/useStore'

export function WelcomeOverlay() {
    const { showWelcome, dismissWelcome } = useStore()

    if (!showWelcome) return null

    return (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center pointer-events-auto z-[100] p-4 animate-in fade-in duration-500">
            <div className="bg-slate-900 border border-slate-700 p-8 sm:p-12 rounded-2xl shadow-2xl max-w-2xl w-full text-center flex flex-col items-center gap-8 relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-blue-500/10 blur-[100px] pointer-events-none" />

                <div className="space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        SYSTEM <span className="text-blue-500">ONLINE</span>
                    </h1>
                    <p className="text-lg text-slate-400 font-light max-w-lg mx-auto">
                        Welcome to the interactive portfolio of Marc-Ben James.
                        Navigate the 3D environment to explore projects, skills, and experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    {/* PC Controls */}
                    <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-xl flex flex-col items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <h3 className="font-bold text-slate-200">Desktop Controls</h3>
                        <ul className="text-sm text-slate-400 font-mono text-left space-y-2">
                            <li><span className="text-emerald-300 font-bold">W A S D</span> to Move</li>
                            <li><span className="text-emerald-300 font-bold">MOUSE</span> to Look</li>
                            <li><span className="text-emerald-300 font-bold">CLICK</span> terminals</li>
                            <li><span className="text-emerald-300 font-bold">ESC</span> to exit terminals</li>
                        </ul>
                    </div>

                    {/* Teleportation / Easy Access */}
                    <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-xl flex flex-col items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        <h3 className="font-bold text-slate-200">Fast Travel</h3>
                        <p className="text-sm text-slate-400 text-center leading-relaxed">
                            Use the <strong className="text-blue-300">Map Button</strong> in the top left corner to instantly jump between zones.
                        </p>
                    </div>
                </div>

                <button
                    onClick={dismissWelcome}
                    className="mt-4 px-10 py-4 bg-white text-slate-950 hover:bg-slate-200 active:bg-slate-300 rounded-full font-bold uppercase tracking-widest transition-all shadow-lg hover:shadow-white/20 hover:scale-105"
                >
                    Initialize Boot Sequence
                </button>
            </div>
        </div>
    )
}
