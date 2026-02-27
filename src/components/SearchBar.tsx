import { useTabStore } from '../store'

export default function SearchBar() {
    const { searchQuery, setSearchQuery, filteredTabs, tabs } = useTabStore()
    const filtered = filteredTabs()

    return (
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
                <input
                    type="text"
                    placeholder="탭 검색... (Ctrl+Shift+K)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-search pl-9"
                    autoFocus
                />
                <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                </svg>
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                )}
            </div>
            {searchQuery && (
                <p className="mt-2 text-xs text-gray-500">
                    {filtered.length}개 탭 검색됨 (총 {tabs.length}개)
                </p>
            )}
        </div>
    )
}
