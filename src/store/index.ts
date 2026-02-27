import { create } from 'zustand'
import { TabInfo, TabGroup, Session, ViewMode } from '../types'

interface TabStore {
    tabs: TabInfo[]
    groups: TabGroup[]
    sessions: Session[]
    searchQuery: string
    viewMode: ViewMode
    selectedTabs: number[]
    isLoading: boolean

    setTabs: (tabs: TabInfo[]) => void
    setGroups: (groups: TabGroup[]) => void
    setSessions: (sessions: Session[]) => void
    setSearchQuery: (query: string) => void
    setViewMode: (mode: ViewMode) => void
    toggleTabSelection: (tabId: number) => void
    clearSelection: () => void
    selectAllTabs: () => void
    setLoading: (loading: boolean) => void

    filteredTabs: () => TabInfo[]
}

export const useTabStore = create<TabStore>((set, get) => ({
    tabs: [],
    groups: [],
    sessions: [],
    searchQuery: '',
    viewMode: 'tabs',
    selectedTabs: [],
    isLoading: true,

    setTabs: (tabs) => set({ tabs }),
    setGroups: (groups) => set({ groups }),
    setSessions: (sessions) => set({ sessions }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setViewMode: (mode) => set({ viewMode: mode, selectedTabs: [] }),

    toggleTabSelection: (tabId) => set((state) => ({
        selectedTabs: state.selectedTabs.includes(tabId)
            ? state.selectedTabs.filter(id => id !== tabId)
            : [...state.selectedTabs, tabId]
    })),

    clearSelection: () => set({ selectedTabs: [] }),

    selectAllTabs: () => set((state) => ({
        selectedTabs: state.tabs.map(tab => tab.id)
    })),

    setLoading: (loading) => set({ isLoading: loading }),

    filteredTabs: () => {
        const { tabs, searchQuery } = get()
        if (!searchQuery.trim()) return tabs

        const query = searchQuery.toLowerCase()
        return tabs.filter(tab =>
            tab.title.toLowerCase().includes(query) ||
            tab.url.toLowerCase().includes(query)
        )
    }
}))
