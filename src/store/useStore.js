import { create } from 'zustand'

export const useStore = create((set) => ({
    currentZone: 'Central Hub',
    selectedProject: null,
    isModalOpen: false,
    showWelcome: true, // Welcome screen is active by default on load

    // Teleportation state
    teleportTarget: null,

    setZone: (zone) => set({ currentZone: zone }),
    triggerTeleport: (position) => set({ teleportTarget: position }),
    clearTeleport: () => set({ teleportTarget: null }),

    openProject: (projectId) => set({ selectedProject: projectId, isModalOpen: true }),
    closeModal: () => set({ selectedProject: null, isModalOpen: false }),
    dismissWelcome: () => set({ showWelcome: false }),
}))
