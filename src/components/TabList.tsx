import { useTabStore } from '../store'
import TabItem from './TabItem'

export default function TabList() {
    const { filteredTabs, groups, isLoading } = useTabStore()
    const tabs = filteredTabs()

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-gray-500 dark:text-gray-400">
                    로딩 중...
                </div>
            </div>
        )
    }

    if (tabs.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center text-gray-500 dark:text-gray-400">
                    <p className="text-4xl mb-2">📭</p>
                    <p>탭이 없습니다</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-2">
            <div className="space-y-1">
                {tabs.map(tab => (
                    <TabItem
                        key={tab.id}
                        tab={tab}
                        group={groups.find(g => g.id === tab.groupId)}
                    />
                ))}
            </div>
        </div>
    )
}
