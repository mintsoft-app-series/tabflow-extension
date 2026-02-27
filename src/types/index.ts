export interface TabInfo {
    id: number
    windowId: number
    title: string
    url: string
    favIconUrl?: string
    active: boolean
    pinned: boolean
    groupId: number
    index: number
}

export interface TabGroup {
    id: number
    title: string
    color: chrome.tabGroups.ColorEnum
    collapsed: boolean
    windowId: number
}

export interface Session {
    id: string
    name: string
    tabs: SavedTab[]
    createdAt: number
    updatedAt: number
}

export interface SavedTab {
    title: string
    url: string
    favIconUrl?: string
    pinned: boolean
    groupTitle?: string
    groupColor?: chrome.tabGroups.ColorEnum
}

export type ViewMode = 'tabs' | 'sessions' | 'settings'

export type GroupColor = 'grey' | 'blue' | 'red' | 'yellow' | 'green' | 'pink' | 'purple' | 'cyan' | 'orange'

export const GROUP_COLORS: GroupColor[] = ['grey', 'blue', 'red', 'yellow', 'green', 'pink', 'purple', 'cyan', 'orange']
