import { useEffect, useState } from 'react'

interface SettingsData {
    darkMode: 'system' | 'light' | 'dark'
    showFavicons: boolean
    confirmClose: boolean
}

const defaultSettings: SettingsData = {
    darkMode: 'system',
    showFavicons: true,
    confirmClose: true
}

export default function Settings() {
    const [settings, setSettings] = useState<SettingsData>(defaultSettings)

    useEffect(() => {
        chrome.storage.local.get('tabflow_settings').then(result => {
            if (result.tabflow_settings) {
                setSettings({ ...defaultSettings, ...result.tabflow_settings })
            }
        })
    }, [])

    const updateSetting = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
        const newSettings = { ...settings, [key]: value }
        setSettings(newSettings)
        chrome.storage.local.set({ tabflow_settings: newSettings })
    }

    return (
        <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
            <div className="space-y-6">
                <section>
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        외관
                    </h2>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-sm text-gray-700 dark:text-gray-300">
                                다크 모드
                            </label>
                            <select
                                value={settings.darkMode}
                                onChange={(e) => updateSetting('darkMode', e.target.value as SettingsData['darkMode'])}
                                className="px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm"
                            >
                                <option value="system">시스템 설정</option>
                                <option value="light">라이트</option>
                                <option value="dark">다크</option>
                            </select>
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="text-sm text-gray-700 dark:text-gray-300">
                                파비콘 표시
                            </label>
                            <input
                                type="checkbox"
                                checked={settings.showFavicons}
                                onChange={(e) => updateSetting('showFavicons', e.target.checked)}
                                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        동작
                    </h2>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-sm text-gray-700 dark:text-gray-300">
                                탭 닫기 전 확인
                            </label>
                            <input
                                type="checkbox"
                                checked={settings.confirmClose}
                                onChange={(e) => updateSetting('confirmClose', e.target.checked)}
                                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        단축키
                    </h2>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex justify-between">
                            <span>탭 검색 열기</span>
                            <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                                Ctrl+Shift+K
                            </kbd>
                        </div>
                        <div className="flex justify-between">
                            <span>다중 선택</span>
                            <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                                Ctrl+Click
                            </kbd>
                        </div>
                    </div>
                </section>

                <section className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-center text-xs text-gray-400">
                        <p>TabFlow v1.0.0</p>
                        <p className="mt-1">Smart Tab Manager for Productivity</p>
                    </div>
                </section>
            </div>
        </div>
    )
}
