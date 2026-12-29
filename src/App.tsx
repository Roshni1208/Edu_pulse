import { useState } from 'react'
import Shell, { Page } from './Shell'
import Login from './screens/Login'
import Dashboard from './screens/Dashboard'
import Tasks from './screens/Tasks'
import Email from './screens/Email'
import Docs from './screens/Docs'
import Chat from './screens/Chat'
import Settings from './screens/Settings'
import Profile from './screens/Profile'
import { initialTasks, Task, initialProfile } from './data'

export default function App() {
  const [auth, setAuth] = useState(false)
  const [page, setPage] = useState<Page>('dashboard')
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [profile, setProfile] = useState(initialProfile)
  const [seed, setSeed] = useState('')
  if (!auth) return <Login onLogin={() => { setAuth(true); setPage('dashboard') }} />
  const toggle = (id: number) => setTasks((x) => x.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  return (
    <Shell page={page} go={setPage} profile={profile}>
      {page === 'dashboard' && <Dashboard name={profile.name} tasks={tasks} toggle={toggle} go={setPage} ask={(q) => { setSeed(q); setPage('chat') }} />}
      {page === 'email' && <Email />}
      {page === 'docs' && <Docs />}
      {page === 'tasks' && <Tasks tasks={tasks} setTasks={setTasks} />}
      {page === 'chat' && <Chat seed={seed} clearSeed={() => setSeed('')} />}
      {page === 'profile' && <Profile profile={profile} setProfile={setProfile} onLogout={() => setAuth(false)} />}
      {page === 'settings' && <Settings />}
    </Shell>
  )
}
