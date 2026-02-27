import { useState } from 'react'
import { useTabStore } from '../store'
import { saveSession, restoreSession, deleteSession, getSessions } from '../utils/chrome'
import { Session } from '../types'

export default function SessionList() {
    const { sessions, setSessions } = useTabStore()
    const [newSessionName, setNewSessionName] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    const handleSave = async () => {
        if (!newSessionName.trim()) return

        setIsSaving(true)
        try {
            await saveSession(newSessionName.trim())
            const updated = await getSessions()
            setSessions(updated)
            setNewSessionName('')
        } finally {
            setIsSaving(false)
        }
    }

    const handleRestore = async (session: Session) => {
        if (confirm(`"${session.name}" 세션을 복원하시겠습니까?`)) {
            await restoreSession(session.id)
            window.close()
        }
    }

    const handleDelete = async (session: Session) => {
        if (confirm(`"${session.name}" 세션을 삭제하시겠습니까?`)) {
            await deleteSession(session.id)
            const updated = await getSessions()
            setSessions(updated)
        }
    }

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp)
        return date.toLocaleDateString('ko-KR', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="세션 이름 (최대 5개 저장)"
                        value={newSessionName}
                        onChange={(e) => setNewSessionName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        className="input-search flex-1"
                        maxLength={50}
                    />
                    <button
                        onClick={handleSave}
                        disabled={!newSessionName.trim() || isSaving}
                        className="btn-primary whitespace-nowrap disabled:opacity-50"
                    >
                        {isSaving ? '저장 중...' : '현재 탭 저장'}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-2">
                {sessions.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center h-full">
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <p className="text-4xl mb-2">💾</p>
                            <p>저장된 세션이 없습니다</p>
                            <p className="text-sm mt-1">현재 탭을 저장해보세요</p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {sessions.map(session => (
                            <div
                                key={session.id}
                                className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-900 dark:text-white truncate">
                                            {session.name}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {session.tabs.length}개 탭 · {formatDate(session.createdAt)}
                                        </p>
                                    </div>
                                    <div className="flex gap-1 ml-2">
                                        <button
                                            onClick={() => handleRestore(session)}
                                            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                                            title="복원"
                                        >
                                            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => handleDelete(session)}
                                            className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
                                            title="삭제"
                                        >
                                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-1">
                                    {session.tabs.slice(0, 5).map((tab, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-300 truncate max-w-[120px]"
                                        >
                                            {tab.title.slice(0, 20)}
                                        </span>
                                    ))}
                                    {session.tabs.length > 5 && (
                                        <span className="px-2 py-0.5 text-xs text-gray-500">
                                            +{session.tabs.length - 5}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
