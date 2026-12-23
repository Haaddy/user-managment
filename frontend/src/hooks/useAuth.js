import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authAPI from '../api/authApi'

function useAuth() {
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    let cancelled = false

    authAPI.me()
      .then((data) => {
        if (!cancelled) setCurrentUser(data)
      })
      .catch(() => {
        if (!cancelled) navigate('/login', { replace: true })
      })

    return () => {
      cancelled = true
    }
  }, [navigate])

  const logout = () => {
    authAPI.logout()
      .then(() => navigate('/login', { replace: true }))
      .catch(() => navigate('/login', { replace: true }))
  }

  return { currentUser, logout }
}

export default useAuth