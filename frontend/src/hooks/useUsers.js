import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import usersAPI from '../api/usersAPI'
import { toTime } from '../utils/date'

function useUsers({ currentUser, showNote, clearSelection }) {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])

  const handleError = (err) => {
    if (err.status === 401 || err.status === 403) {
      navigate('/login', { replace: true })
    } else {
      showNote('error', err.message)
    }
  }

  useEffect(() => {
    if (!currentUser) return

    let cancelled = false

    usersAPI.getAll()
      .then((list) => {
        if (cancelled) return
        const sorted = [...list].sort((a, b) => toTime(b.lastLogin) - toTime(a.lastLogin))
        setUsers(sorted)
      })
      .catch((err) => {
        if (!cancelled) handleError(err)
      })

    return () => {
      cancelled = true
    }
    // handleError и showNote пересоздаются каждый рендер, поэтому в зависимостях их нет
  }, [currentUser, navigate])

  const deleteUsers = (ids) => {
    if (ids.length === 0) return

    usersAPI.deleteAll(ids)
      .then(() => {
        setUsers((prev) => prev.filter((u) => !ids.includes(u.id)))
        clearSelection()
        showNote('success', `Удалено пользователей: ${ids.length}`)
        if (currentUser && ids.includes(currentUser.id)) {
          navigate('/login', { replace: true })
        }
      })
      .catch((err) => handleError(err))
  }

  const updateBlocked = (ids, isBlocked) => {
    if (ids.length === 0) return

    Promise.all(ids.map((id) => usersAPI.setBlocked(id, isBlocked)))
      .then((results) => {
        setUsers((prev) =>
          prev.map((u) => {
            const updated = results.find((r) => r.id === u.id)
            return updated ? { ...u, ...updated } : u
          })
        )
        clearSelection()
        showNote(
          'success',
          isBlocked ? 'Пользователь заблокирован' : 'Пользователь разблокирован'
        )
        if (isBlocked && currentUser && ids.includes(currentUser.id)) {
          navigate('/login', { replace: true })
        }
      })
      .catch((err) => handleError(err))
  }

  return { users, deleteUsers, updateBlocked }
}

export default useUsers