import { TabInfo, TabGroup, Session, SavedTab, GroupColor } from '../types'

const SESSIONS_KEY = 'tabflow_sessions'
const MAX_SESSIONS = 5

export async function getAllTabs(): Promise<TabInfo[]> {
    const tabs = await chrome.tabs.query({})
    return tabs.map(tab => ({
        id: tab.id!,
        windowId: tab.windowId!,
        title: tab.title || '',
        url: tab.url || '',
        favIconUrl: tab.favIconUrl,
        active: tab.active,
        pinned: tab.pinned,
        groupId: tab.groupId,
        index: tab.index
    }))
}

export async function getAllGroups(): Promise<TabGroup[]> {
    const groups = await chrome.tabGroups.query({})
    return groups.map(group => ({
        id: group.id,
        title: group.title || '',
        color: group.color,
        collapsed: group.collapsed,
        windowId: group.windowId
    }))
}

export async function activateTab(tabId: number): Promise<void> {
    const tab = await chrome.tabs.get(tabId)
    await chrome.windows.update(tab.windowId, { focused: true })
    await chrome.tabs.update(tabId, { active: true })
}

export async function closeTab(tabId: number): Promise<void> {
    await chrome.tabs.remove(tabId)
}

export async function closeTabs(tabIds: number[]): Promise<void> {
    await chrome.tabs.remove(tabIds)
}

export async function createGroup(tabIds: number[], title: string, color: GroupColor): Promise<number> {
    const groupId = await chrome.tabs.group({ tabIds })
    await chrome.tabGroups.update(groupId, { title, color })
    return groupId
}

export async function addToGroup(tabIds: number[], groupId: number): Promise<void> {
    await chrome.tabs.group({ tabIds, groupId })
}

export async function ungroupTabs(tabIds: number[]): Promise<void> {
    await chrome.tabs.ungroup(tabIds)
}

export async function toggleGroupCollapse(groupId: number, collapsed: boolean): Promise<void> {
    await chrome.tabGroups.update(groupId, { collapsed })
}

export async function getSessions(): Promise<Session[]> {
    const result = await chrome.storage.local.get(SESSIONS_KEY)
    return result[SESSIONS_KEY] || []
}

export async function saveSession(name: string): Promise<Session> {
    const tabs = await getAllTabs()
    const groups = await getAllGroups()

    const savedTabs: SavedTab[] = tabs.map(tab => {
        const group = groups.find(g => g.id === tab.groupId)
        return {
            title: tab.title,
            url: tab.url,
            favIconUrl: tab.favIconUrl,
            pinned: tab.pinned,
            groupTitle: group?.title,
            groupColor: group?.color
        }
    })

    const session: Session = {
        id: crypto.randomUUID(),
        name,
        tabs: savedTabs,
        createdAt: Date.now(),
        updatedAt: Date.now()
    }

    const sessions = await getSessions()
    sessions.unshift(session)

    if (sessions.length > MAX_SESSIONS) {
        sessions.pop()
    }

    await chrome.storage.local.set({ [SESSIONS_KEY]: sessions })
    return session
}

export async function restoreSession(sessionId: string): Promise<void> {
    const sessions = await getSessions()
    const session = sessions.find(s => s.id === sessionId)

    if (!session) return

    const groupMap = new Map<string, number>()

    for (const tab of session.tabs) {
        const newTab = await chrome.tabs.create({
            url: tab.url,
            pinned: tab.pinned
        })

        if (tab.groupTitle && newTab.id) {
            const groupKey = `${tab.groupTitle}-${tab.groupColor}`

            if (groupMap.has(groupKey)) {
                await chrome.tabs.group({
                    tabIds: [newTab.id],
                    groupId: groupMap.get(groupKey)!
                })
            } else {
                const groupId = await chrome.tabs.group({ tabIds: [newTab.id] })
                await chrome.tabGroups.update(groupId, {
                    title: tab.groupTitle,
                    color: tab.groupColor || 'grey'
                })
                groupMap.set(groupKey, groupId)
            }
        }
    }
}

export async function deleteSession(sessionId: string): Promise<void> {
    const sessions = await getSessions()
    const filtered = sessions.filter(s => s.id !== sessionId)
    await chrome.storage.local.set({ [SESSIONS_KEY]: filtered })
}

export async function updateSessionName(sessionId: string, name: string): Promise<void> {
    const sessions = await getSessions()
    const session = sessions.find(s => s.id === sessionId)

    if (session) {
        session.name = name
        session.updatedAt = Date.now()
        await chrome.storage.local.set({ [SESSIONS_KEY]: sessions })
    }
}
