import { useEffect } from 'react'
import { useTabStore } from '../store'
import { getAllTabs, getAllGroups, getSessions } from '../utils/chrome'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import TabList from '../components/TabList'
import TabActions from '../components/TabActions'
import SessionList from '../components/SessionList'
import Settings from '../components/Settings'

export default function App() {
    const { viewMode, setTabs, setGroups, setSessions, setLoading } = useTabStore()

    useEffect(() => {
        const loadData = async () => {
            setLoading(true)
            try {
                const [tabs, groups, sessions] = await Promise.all([
                    getAllTabs(),
                    getAllGroups(),
                    getSessions()
                ])
                setTabs(tabs)
                setGroups(groups)
                setSessions(sessions)
            } catch (error) {
                console.error('Failed to load data:', error)
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [setTabs, setGroups, setSessions, setLoading])

    return (
        <div className="w-[400px] h-[600px] flex flex-col bg-white dark:bg-gray-900">
            <Header />

            {viewMode === 'tabs' && (
                <>
                    <SearchBar />
                    <TabList />
                    <TabActions />
                </>
            )}

            {viewMode === 'sessions' && <SessionList />}

            {viewMode === 'settings' && <Settings />}
        </div>
    )
}
