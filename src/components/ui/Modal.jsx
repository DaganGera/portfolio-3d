import { useEffect, useMemo } from 'react'
import { useStore } from '../../store/useStore'
import projectsData from '../../data/projects.json'

export function Modal() {
    const { isModalOpen, selectedProject, closeModal } = useStore()

    // Find the specific project payload from JSON based on the selected ID
    const project = useMemo(() => {
        if (!selectedProject) return null
        if (selectedProject === 'skills') {
            return { title: 'Technical Skills Matrix', type: 'skills' }
        }
        if (selectedProject === 'certs') {
            return { title: 'Certifications Gallery', type: 'certs' }
        }
        if (selectedProject === 'resume') {
            return { title: 'Interactive Resume', type: 'resume' }
        }
        if (selectedProject === 'contact') {
            return { title: 'Contact Information', type: 'contact' }
        }
        const found = projectsData.find(p => p.id === selectedProject)
        return found ? { ...found, type: 'project' } : {
            title: selectedProject,
            description: "Detailed description not found for this item.",
            tech: ["Unknown"],
            links: { github: "#", live: "#" },
            type: 'project'
        }
    }, [selectedProject])

    // Handle Escape key to close modal
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isModalOpen) {
                closeModal()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isModalOpen, closeModal])

    if (!isModalOpen || !project) return null

    // Ensure click outside of modal background closes the modal
    const handleBackdropClick = (e) => {
        if (e.target.id === 'modal-backdrop') {
            closeModal()
        }
    }

    return (
        <div
            id="modal-backdrop"
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center pointer-events-auto z-50 p-4 sm:p-8 animate-in fade-in duration-200"
            onClick={handleBackdropClick}
        >
            <div className="bg-slate-900 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl border border-slate-700 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">

                {/* Modal Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase shadow-sm">
                        {project.title}
                    </h2>
                    <button
                        onClick={closeModal}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors group flex items-center justify-center"
                        title="Press Esc to close"
                    >
                        <span className="font-mono text-sm tracking-widest">[CLOSE]</span>
                    </button>
                </div>

                {project.type === 'skills' ? (
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
                        <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-2">
                            A categorized overview of technical proficiencies and capabilities.
                        </p>

                        <section>
                            <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Frontend Development</h3>
                            <div className="bg-slate-950 rounded border border-slate-800 p-6 shadow-inner text-slate-500">
                                <span className="font-mono bg-slate-900/80 p-3 rounded text-sm block text-center text-teal-400">
                                    [INSERT SKILL DETAILS HERE]
                                </span>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Backend & Cloud Infrastructure</h3>
                            <div className="bg-slate-950 rounded border border-slate-800 p-6 shadow-inner text-slate-500">
                                <span className="font-mono bg-slate-900/80 p-3 rounded text-sm block text-center text-blue-400">
                                    [INSERT SKILL DETAILS HERE]
                                </span>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Tools, Architecture & Methodologies</h3>
                            <div className="bg-slate-950 rounded border border-slate-800 p-6 shadow-inner text-slate-500">
                                <span className="font-mono bg-slate-900/80 p-3 rounded text-sm block text-center text-violet-400">
                                    [INSERT SKILL DETAILS HERE]
                                </span>
                            </div>
                        </section>
                    </div>
                ) : project.type === 'certs' ? (
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">
                        <p className="text-slate-300 leading-relaxed text-base sm:text-lg text-center">
                            Professional certifications and continued education.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Certificate 1 Placeholder */}
                            <div className="flex flex-col gap-3 group">
                                <div className="w-full aspect-[4/3] bg-slate-950 rounded-lg border-2 border-slate-800/80 flex items-center justify-center text-slate-500 shadow-inner overflow-hidden relative group-hover:border-amber-500/50 transition-colors">
                                    <span className="font-mono bg-slate-900/90 p-3 rounded text-sm group-hover:text-amber-400 transition-colors z-10 text-center mx-4 shadow-lg border border-slate-800">
                                        [INSERT CERTIFICATE IMAGE HERE]
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 opacity-40 group-hover:opacity-60 transition-opacity" />
                                </div>
                                <div className="text-center">
                                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">AWS Solutions Architect</h4>
                                    <p className="text-xs text-slate-400 font-mono mt-1">Issued: 2024 &bull; ID: [INSERT ID]</p>
                                </div>
                            </div>

                            {/* Certificate 2 Placeholder */}
                            <div className="flex flex-col gap-3 group">
                                <div className="w-full aspect-[4/3] bg-slate-950 rounded-lg border-2 border-slate-800/80 flex items-center justify-center text-slate-500 shadow-inner overflow-hidden relative group-hover:border-amber-500/50 transition-colors">
                                    <span className="font-mono bg-slate-900/90 p-3 rounded text-sm group-hover:text-amber-400 transition-colors z-10 text-center mx-4 shadow-lg border border-slate-800">
                                        [INSERT CERTIFICATE IMAGE HERE]
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 opacity-40 group-hover:opacity-60 transition-opacity" />
                                </div>
                                <div className="text-center">
                                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Google Cloud Professional</h4>
                                    <p className="text-xs text-slate-400 font-mono mt-1">Issued: 2023 &bull; ID: [INSERT ID]</p>
                                </div>
                            </div>

                            {/* Certificate 3 Placeholder */}
                            <div className="flex flex-col gap-3 group">
                                <div className="w-full aspect-[4/3] bg-slate-950 rounded-lg border-2 border-slate-800/80 flex items-center justify-center text-slate-500 shadow-inner overflow-hidden relative group-hover:border-amber-500/50 transition-colors">
                                    <span className="font-mono bg-slate-900/90 p-3 rounded text-sm group-hover:text-amber-400 transition-colors z-10 text-center mx-4 shadow-lg border border-slate-800">
                                        [INSERT CERTIFICATE IMAGE HERE]
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 opacity-40 group-hover:opacity-60 transition-opacity" />
                                </div>
                                <div className="text-center">
                                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Certified Kubernetes Admin</h4>
                                    <p className="text-xs text-slate-400 font-mono mt-1">Issued: 2025 &bull; ID: [INSERT ID]</p>
                                </div>
                            </div>

                        </div>
                    </div>
                ) : project.type === 'resume' ? (
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar bg-slate-900">
                        <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto w-full">
                            {/* Resume Page 1 */}
                            <div className="w-full bg-slate-950 rounded-lg shadow-2xl p-2 border border-slate-800">
                                <img src="/resume/resume_1.png" alt="Resume Page 1" className="w-full h-auto rounded filter brightness-90 hover:brightness-100 transition-all cursor-crosshair" />
                            </div>

                            {/* Resume Page 2 */}
                            <div className="w-full bg-slate-950 rounded-lg shadow-2xl p-2 border border-slate-800">
                                <img src="/resume/resume_2.png" alt="Resume Page 2" className="w-full h-auto rounded filter brightness-90 hover:brightness-100 transition-all cursor-crosshair" />
                            </div>
                        </div>

                        {/* Sticky Action Footer purely for the resume mode */}
                        <div className="flex justify-center mt-4">
                            <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white rounded-full font-bold transition-transform hover:scale-105 shadow-xl shadow-emerald-900/40 text-center flex items-center justify-center gap-3 tracking-wide">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                [DOWNLOAD PDF]
                            </button>
                        </div>
                    </div>
                ) : project.type === 'contact' ? (
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center gap-8 custom-scrollbar bg-slate-900">
                        <p className="text-slate-300 leading-relaxed text-lg sm:text-xl text-center max-w-2xl font-light">
                            Let's build something amazing together. Reach out via any of the channels below.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl mt-4">
                            {/* Email */}
                            <a href="mailto:marcbenjames007@gmail.com" className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl bg-slate-950 border border-slate-800 hover:border-red-500/50 hover:bg-slate-900 transition-all group shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-500 group-hover:text-red-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <h3 className="text-lg font-bold text-slate-200">Email</h3>
                                <p className="text-sm font-mono text-slate-400 group-hover:text-red-300 transition-colors break-all text-center">marcbenjames007@gmail.com</p>
                            </a>

                            {/* LinkedIn */}
                            <a href="https://www.linkedin.com/in/marcben-james-samuel-117405385?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all group shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-500 group-hover:text-blue-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                                <h3 className="text-lg font-bold text-slate-200">LinkedIn</h3>
                                <p className="text-sm font-mono text-slate-400 group-hover:text-blue-400 transition-colors">Connect</p>
                            </a>

                            {/* GitHub */}
                            <a href="https://github.com/DaganGera" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-400/50 hover:bg-slate-900 transition-all group shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-500 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <h3 className="text-lg font-bold text-slate-200">GitHub</h3>
                                <p className="text-sm font-mono text-slate-400 group-hover:text-slate-300 transition-colors">DaganGera</p>
                            </a>

                            {/* Portfolio Link / Website */}
                            <a href="#" className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl bg-slate-950 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-900 transition-all group shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-500 group-hover:text-violet-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                                <h3 className="text-lg font-bold text-slate-200">Portfolio</h3>
                                <p className="text-sm font-mono text-slate-400 group-hover:text-violet-300 transition-colors">[LINK PLACEHOLDER]</p>
                            </a>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Scrollable Content Area */}
                        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">

                            {/* Main Visual/Video Placeholder */}
                            <div className="w-full aspect-video bg-slate-950 rounded border border-slate-800 flex items-center justify-center text-slate-500 shadow-inner group relative overflow-hidden">
                                <span className="font-mono bg-slate-900/80 p-3 rounded text-sm group-hover:text-blue-400 transition-colors z-10 text-center">
                                    [INSERT PROJECT DEMO VIDEO HERE]
                                </span>
                                {/* Abstract background indicating video frame */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800 opacity-50" />
                            </div>

                            {/* Description Section */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-200 mb-2 border-l-4 border-blue-500 pl-3">Overview</h3>
                                <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                                    {project.description}
                                </p>
                            </section>

                            {/* Architecture / Image Placeholder */}
                            <div className="w-full h-48 sm:h-64 bg-slate-950 rounded border border-slate-800 flex items-center justify-center text-slate-500 shadow-inner group relative overflow-hidden">
                                <span className="font-mono bg-slate-900/80 p-3 rounded text-sm group-hover:text-violet-400 transition-colors z-10 text-center mx-4">
                                    [INSERT ARCHITECTURE DIAGRAM OR SCREENSHOTS HERE]
                                </span>
                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950 opacity-40" />
                            </div>

                            {/* Tech Stack Tags */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-200 mb-3 border-l-4 border-teal-500 pl-3">Tech Stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((techItem) => (
                                        <span key={techItem} className="px-3 py-1 bg-slate-800 text-teal-300 rounded-full text-sm font-medium border border-teal-900/50 shadow-sm">
                                            {techItem}
                                        </span>
                                    ))}
                                </div>
                            </section>

                        </div>

                        {/* Modal Footer / Actions */}
                        <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex flex-wrap gap-4">
                            <a
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 sm:flex-none px-6 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20 text-center flex items-center justify-center gap-2"
                            >
                                <span>[INSERT LIVE DEMO LINK HERE]</span>
                            </a>
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 sm:flex-none px-6 py-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:bg-slate-600 text-white rounded-lg font-medium transition-colors text-center flex items-center justify-center gap-2"
                            >
                                <span>[INSERT GITHUB LINK HERE]</span>
                            </a>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
