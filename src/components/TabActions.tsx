import { useState } from 'react'
import { useTabStore } from '../store'
import { closeTabs, createGroup, ungroupTabs, getAllTabs, getAllGroups } from '../utils/chrome'
import { GROUP_COLORS, GroupColor } from '../types'

export default function TabActions() {
    const { selectedTabs, clearSelection, setTabs, setGroups, tabs, selectAllTabs } = useTabStore()
    const [showGroupMenu, setShowGroupMenu] = useState(false)
    const [groupName, setGroupName] = useState('')
    const [groupColor, setGroupColor] = useState<GroupColor>('blue')

    const hasSelection = selectedTabs.length > 0

    const handleCloseSelected = async () => {
        await closeTabs(selectedTabs)
        setTabs(tabs.filter(t => !selectedTabs.includes(t.id)))
        clearSelection()
    }

    const handleCreateGroup = async () => {
        if (selectedTabs.length === 0) return

        await createGroup(selectedTabs, groupName || '새 그룹', groupColor)
        const [newTabs, newGroups] = await Promise.all([getAllTabs(), getAllGroups()])
        setTabs(newTabs)
        setGroups(newGroups)
        clearSelection()
        setShowGroupMenu(false)
        setGroupName('')
    }

    const handleUngroup = async () => {
        await ungroupTabs(selectedTabs)
        const [newTabs, newGroups] = await Promise.all([getAllTabs(), getAllGroups()])
        setTabs(newTabs)
        setGroups(newGroups)
        clearSelection()
    }

    const colorClasses: Record<GroupColor, string> = {
        grey: 'bg-gray-400',
        blue: 'bg-blue-500',
        red: 'bg-red-500',
        yellow: 'bg-yellow-500',
        green: 'bg-green-500',
        pink: 'bg-pink-500',
        purple: 'bg-purple-500',
        cyan: 'bg-cyan-500',
        orange: 'bg-orange-500'
    }

    return (
        <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-3 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={hasSelection ? clearSelection : selectAllTabs}
                        className="btn-secondary text-xs"
                    >
                        {hasSelection ? '선택 해제' : '전체 선택'}
                    </button>
                    {hasSelection && (
                        <span className="text-xs text-gray-500">
                            {selectedTabs.length}개 선택됨
                        </span>
                    )}
                </div>

                {hasSelection && (
                    <div className="flex gap-2 relative">
                        <button
                            onClick={() => setShowGroupMenu(!showGroupMenu)}
                            className="btn-primary text-xs"
                        >
                            그룹 만들기
                        </button>
                        <button
                            onClick={handleUngroup}
                            className="btn-secondary text-xs"
                        >
                            그룹 해제
                        </button>
                        <button
                            onClick={handleCloseSelected}
                            className="btn-secondary text-xs text-red-600 hover:bg-red-50"
                        >
                            닫기
                        </button>

                        {showGroupMenu && (
                            <div className="absolute bottom-full right-0 mb-2 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 w-56">
                                <input
                                    type="text"
                                    placeholder="그룹 이름"
                                    value={groupName}
                                    onChange={(e) => setGroupName(e.target.value)}
                                    className="input-search text-sm mb-2"
                                />
                                <div className="flex flex-wrap gap-1 mb-3">
                                    {GROUP_COLORS.map(color => (
                                        <button
                                            key={color}
                                            onClick={() => setGroupColor(color)}
                                            className={`w-6 h-6 rounded-full ${colorClasses[color]} ${
                                                groupColor === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                                            }`}
                                        />
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleCreateGroup}
                                        className="btn-primary text-xs flex-1"
                                    >
                                        만들기
                                    </button>
                                    <button
                                        onClick={() => setShowGroupMenu(false)}
                                        className="btn-secondary text-xs"
                                    >
                                        취소
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
