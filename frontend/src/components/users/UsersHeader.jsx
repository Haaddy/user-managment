import { Link } from 'react-router-dom'

function UsersHeader() {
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
      <Link
        to="/login"
        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700! hover:bg-slate-50 hover:no-underline focus-visible:outline-blue-600"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 17v3H4V4h6v3M9 12h12m-5-5 5 5-5 5" />
        </svg>
        Выйти
      </Link>
    </div>
  </header>
  )
}

export default UsersHeader
