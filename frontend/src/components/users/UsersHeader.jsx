function UsersHeader(props) {
  const {logout, currentUser, onResendVerification,isResending}=props
  const isUnverified = currentUser?.status==='Unverified'
  return (
  <header className="border-b border-slate-200 bg-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <svg className="size-10 shrink-0 text-blue-700" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="currentColor" />
          <path d="m10 15 10-5 10 5-10 5-10-5Z" fill="white" />
          <path d="m10 20 10 5 10-5v4l-10 5-10-5v-4Z" fill="white" opacity=".8" />
        </svg>
        <span className="text-base font-semibold tracking-tight text-slate-800 sm:text-lg">
          Управление пользователями
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {isUnverified && (
            <button
              type="button"
              onClick={onResendVerification}
              disabled={isResending}
              title="Отправить письмо для подтверждения почты ещё раз"
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 text-sm font-medium text-amber-900 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-amber-600"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {isResending ? 'Отправляем…' : 'Отправить письмо ещё раз'}
            </button>
          )}
           <button
              onClick={logout}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700! hover:bg-slate-50 hover:no-underline focus-visible:outline-blue-600"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 17v3H4V4h6v3M9 12h12m-5-5 5 5-5 5" />
              </svg>
              Выйти
            </button>
      </div>
    </div>
  </header>
  )
}

export default UsersHeader
