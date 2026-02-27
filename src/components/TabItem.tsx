import { TabInfo, TabGroup } from '../types'
import { useTabStore } from '../store'
import { activateTab, closeTab } from '../utils/chrome'

interface Props {
    tab: TabInfo
    group?: TabGroup
}

const groupColorClasses: Record<string, string> = {
    grey: 'bg-gray-200 text-gray-700',
    blue: 'bg-blue-100 text-blue-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    green: 'bg-green-100 text-green-700',
    pink: 'bg-pink-100 text-pink-700',
    purple: 'bg-purple-100 text-purple-700',
    cyan: 'bg-cyan-100 text-cyan-700',
    orange: 'bg-orange-100 text-orange-700'
}

export default function TabItem({ tab, group }: Props) {
    const { selectedTabs, toggleTabSelection, setTabs, tabs } = useTabStore()
    const isSelected = selectedTabs.includes(tab.id)

    const handleClick = (e: React.MouseEvent) => {
        if (e.ctrlKey || e.metaKey) {
            toggleTabSelection(tab.id)
        } else {
            activateTab(tab.id)
            window.close()
        }
    }

    const handleClose = async (e: React.MouseEvent) => {
        e.stopPropagation()
        await closeTab(tab.id)
        setTabs(tabs.filter(t => t.id !== tab.id))
    }

    const getFaviconUrl = () => {
        if (tab.favIconUrl) return tab.favIconUrl
        try {
            const url = new URL(tab.url)
            return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=32`
        } catch {
            return undefined
        }
    }

    return (
        <div
            onClick={handleClick}
            className={`tab-item group ${tab.active ? 'active' : ''} ${isSelected ? 'ring-2 ring-primary' : ''}`}
        >
            <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleTabSelection(tab.id)}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
            />

            <img
                src={getFaviconUrl()}
                alt=""
                className="w-5 h-5 rounded flex-shrink-0"
                onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%239CA3AF"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>'
                }}
            />

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {tab.title || '(제목 없음)'}
                    </span>
                    {tab.pinned && (
                        <span className="text-xs text-gray-400">📌</span>
                    )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                    {group && (
                        <span className={`group-badge ${groupColorClasses[group.color] || groupColorClasses.grey}`}>
                            {group.title || '그룹'}
                        </span>
                    )}
                    <span className="text-xs text-gray-400 truncate">
                        {tab.url.replace(/^https?:\/\//, '').split('/')[0]}
                    </span>
                </div>
            </div>

            <button
                onClick={handleClose}
                className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-gray-200 dark:hover:bg-gray-600 transition-opacity"
                title="탭 닫기"
            >
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    )
}
