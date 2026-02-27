chrome.commands.onCommand.addListener((command) => {
    if (command === 'open-search') {
        chrome.action.openPopup()
    }
})

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        chrome.storage.local.set({
            tabflow_settings: {
                darkMode: 'system',
                showFavicons: true,
                confirmClose: true
            },
            tabflow_sessions: []
        })
    }
})

chrome.tabs.onRemoved.addListener(() => {
    // Tab removed event - can be used for future features
})

chrome.tabs.onUpdated.addListener((_tabId, changeInfo) => {
    if (changeInfo.status === 'complete') {
        // Tab updated event - can be used for future features
    }
})

export {}
