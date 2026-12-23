import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import authAPI from '../api/authApi'

function useEmailVerification({ showNote }) {
  const location = useLocation()
  const navigate = useNavigate()

  const [showModal, setShowModal] = useState(
    Boolean(location.state?.showVerifyModal)
  )
  const [email] = useState(location.state?.verifyEmail ?? '')
  const [isResending, setIsResending] = useState(false)

  useEffect(() => {
    if (!location.state?.showVerifyModal) return
    navigate(location.pathname, { replace: true, state: null })
  }, [location.state, location.pathname, navigate])

  const closeModal = () => setShowModal(false)

  const resend = () => {
    if (isResending) return
    setIsResending(true)

    authAPI.resendVerification()
      .then(() => {
        showNote('success', 'Письмо для подтверждения отправлено повторно')
      })
      .catch((err) => {
        if (err.status === 401 || err.status === 403) {
          navigate('/login', { replace: true })
          return
        }
        showNote('error', err.message || 'Не удалось отправить письмо')
      })
      .finally(() => setIsResending(false))
  }

  return {
    showModal,
    email,
    closeModal,
    isResending,
    resend,
  }
}

export default useEmailVerification