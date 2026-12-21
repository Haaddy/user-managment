import UsersHeader from '../components/users/UsersHeader'
import UsersToolbar from '../components/users/UsersToolbar'
import UsersTable from '../components/users/UsersTable'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'



function UserManagmentPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)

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
        if (!cancelled) setUsers(list)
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
      <UsersHeader />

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
          <UsersToolbar />
          <UsersTable users={users} />
        </section>
      </main>
    </div>
  )
}

export default UserManagmentPage
