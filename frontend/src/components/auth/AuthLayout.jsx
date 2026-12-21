function AuthLayout(props) {
  const { children } = props

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-100 px-4 py-10 sm:px-6">
      <div className="mb-7 flex items-center gap-3">
        <svg className="size-10 text-blue-700" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="currentColor" />
          <path d="m10 15 10-5 10 5-10 5-10-5Z" fill="white" />
          <path d="m10 20 10 5 10-5v4l-10 5-10-5v-4Z" fill="white" opacity=".8" />
        </svg>
        <span className="text-lg font-semibold tracking-tight text-slate-800">
          Управление пользователями
        </span>
      </div>

      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        {children}
      </section>
    </main>
  )
}

export default AuthLayout
