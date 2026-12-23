import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import authAPI from '../api/authApi'

function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const startedToken = useRef(null)
  const [result, setResult] = useState({ status: 'loading', message: '' })

  useEffect(() => {
    if (!token || startedToken.current === token) return
    startedToken.current = token

    authAPI.verify(token)
      .then(() => {
        setResult({ status: 'success', message: 'Почта подтверждена' })
      })
      .catch((err) => {
        setResult({ status: 'error', message: err.message || 'Не удалось подтвердить почту' })
      })
  }, [token])

  const display = token
    ? result
    : { status: 'error', message: 'Ссылка подтверждения недействительна' }

  const isLoading = display.status === 'loading'
  const isSuccess = display.status === 'success'

  return (
    <AuthLayout>
      <AuthHeader
        title="Подтверждение почты"
        description="Одноразовая ссылка из письма активирует аккаунт."
      />

      <div className="mt-7 grid gap-4">
        {isLoading ? (
          <p className="text-sm text-slate-600" role="status">
            Проверяем ссылку…
          </p>
        ) : (
          <p
            role={isSuccess ? 'status' : 'alert'}
            className={`rounded-lg px-3 py-2 text-sm ${
              isSuccess ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
            }`}
          >
            {display.message}
          </p>
        )}

        {!isLoading && (
          <Link
            to="/login"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-blue-700 px-4 text-base font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900"
          >
            Перейти ко входу
          </Link>
        )}
      </div>
    </AuthLayout>
  )
}

export default VerifyEmailPage