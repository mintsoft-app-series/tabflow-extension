import { ViewMode } from '../types'
import { useTabStore } from '../store'

const tabs: { mode: ViewMode; label: string; icon: string }[] = [
    { mode: 'tabs', label: '탭', icon: '📑' },
    { mode: 'sessions', label: '세션', icon: '💾' },
    { mode: 'settings', label: '설정', icon: '⚙️' }
]

export default function Header() {
    const { viewMode, setViewMode } = useTabStore()

    return (
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                TabFlow
            </h1>
            <nav className="flex gap-1">
                {tabs.map(({ mode, label, icon }) => (
                    <button
                        key={mode}
                        onClick={() => setViewMode(mode)}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                            viewMode === mode
                                ? 'bg-primary text-white'
                                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                        }`}
                    >
                        <span className="mr-1">{icon}</span>
                        {label}
                    </button>
                ))}
            </nav>
        </header>
    )
}
