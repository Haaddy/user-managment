import UsersHeader from '../components/users/UsersHeader'
import UsersToolbar from '../components/users/UsersToolbar'
import UsersTable from '../components/users/UsersTable'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toTime} from '../utils/date'



function UserManagmentPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [selectetIds, setSelectedIds]=useState([])

  const handleLogout = () => {
    fetch('/auth/logout', { method: 'POST', credentials: 'include' })
    .then(() => navigate('/login', { replace: true }))
  }

  const onToggleAll=()=>{
    const allSelected = users.length > 0 && users.every((u)=> selectetIds.includes(u.id))
    setSelectedIds(allSelected ? [] :users.map((u)=> u.id))
  }
  const onToggleUser = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
  }

  const deleteUsers=(ids) =>{
    if (ids.length === 0) return
    Promise.all(ids.map((id)=>{
      fetch(`/users/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      .then((res)=>{
        return res.json().then((data)=>{
          if (!res.ok) {
            const err = new Error(data?.error || 'Не удалось удалить пользователя')
            err.status = res.status
            throw err
          }
          return data
        })
      })
    }))
    .then(()=>{
      setUsers((prev) => prev.filter((u) => !ids.includes(u.id)))
      setSelectedIds([])
      if (currentUser && ids.includes(currentUser.id)) {
        navigate('/login', { replace: true })
      }
    })
    .catch((err) => {
      if (err.status === 401 || err.status === 403) {
        navigate('/login', { replace: true })
      } else {
        console.log(err.message)
      }
    })

  }

  const deleteSelected = () => deleteUsers([...selectetIds])

  const deleteUnverified = () => {
    const ids = users.filter((u) => u.status === 'Unverified').map((u) => u.id)
    deleteUsers(ids)
  }

  const updateBlocked = (ids, isBlocked) => {
    if (ids.length === 0) return

    Promise.all(
      ids.map((id) =>
        fetch(`/users/${id}/block`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ isBlocked }),
        }).then((res) =>
          res
            .json()
            .catch(() => null)
            .then((data) => {
              if (!res.ok) {
                const err = new Error(data?.error || 'Не удалось изменить блокировку')
                err.status = res.status
                throw err
              }
              return data
            })
        )
      )
    )
    .then((results) => {
      setUsers((prev) =>
        prev.map((u) => {
          const updated = results.find((r) => r.id === u.id)
          return updated ? { ...u, ...updated } : u
        })
      )
      setSelectedIds([])

      if (isBlocked && currentUser && ids.includes(currentUser.id)) {
        navigate('/login', { replace: true })
      }
    })
    .catch((err) => {
      if (err.status === 401 || err.status === 403) {
        navigate('/login', { replace: true })
      } else {
        console.log(err.message)
      }
    })
  }

  const blockSelected = () => {
    const ids = users.filter((u) => selectetIds.includes(u.id) && !u.isBlocked).map((u) => u.id)
    updateBlocked(ids, true)
  }

  const unblockSelected = () => {
    const ids = users.filter((u) => selectetIds.includes(u.id) && u.isBlocked).map((u) => u.id)
    updateBlocked(ids, false)
  }

  useEffect(()=>{
    let cancelled = false;
    fetch('/auth/me', { credentials: 'include' })
    .then((res)=>{
      return res.json().then((data)=>{
        if (!res.ok) throw new Error(data?.error || 'Unauthorized')
        return data
      })
    })
    .then((data)=>{
      if(cancelled) return
      setCurrentUser(data)
    })
    .catch((err)=>{
      if (cancelled) return
      navigate('/login', { replace: true })
    })

    return () => {cancelled = true}
  },[navigate])

  useEffect(() => {
    if (!currentUser) return

    let cancelled = false

    fetch('/users', { credentials: 'include' })
      .then((res) =>
        res
          .json()
          .catch(() => null)
          .then((data) => {
            if (!res.ok) {
              const err = new Error(data?.error || 'Failed to load users')
              err.status = res.status
              throw err
            }
            return data
          })
      )
      .then((list) => {
        if (cancelled) return
        const sorted = [...list].sort((a, b) => toTime(b.lastLogin) - toTime(a.lastLogin))
        setUsers(sorted)
      })
      .catch((err) => {
        if (cancelled) return
        if (err.status === 401 || err.status === 403) {
          navigate('/login', { replace: true })
        } else {
          console.log(err.message)
        }
      })

    return () => { cancelled = true }
  }, [currentUser, navigate])


  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <UsersHeader logout={handleLogout}/>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
        <div className="mb-6 grid gap-2">
          <h1 className="text-3xl! font-semibold! leading-tight! tracking-tight! text-slate-900">
            Пользователи
          </h1>
          <p className="text-sm leading-6 text-slate-600">
            Просматривайте аккаунты и управляйте их статусами.
          </p>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" aria-label="Список пользователей">
          <UsersToolbar 
            hasUnverified={users.some((u) => u.status === 'Unverified')}
            onBlock = {blockSelected}
            onUnblock ={unblockSelected}
            onDelete={deleteSelected}
            onDeleteUnverified={deleteUnverified}
            selectedCount = {selectetIds.length}
            />
          <UsersTable users={users} 
            toggleAll={onToggleAll}
            selectetIds={selectetIds}
            toggleUser={onToggleUser}/>
        </section>
      </main>
    </div>
  )
}

export default UserManagmentPage
