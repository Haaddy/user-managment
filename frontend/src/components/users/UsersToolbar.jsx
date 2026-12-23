function UsersToolbar(props) {

  const{
    hasUnverified,
    onBlock,
    onUnblock,
    onDelete,
    onDeleteUnverified,
    selectedCount,
  } = props

  const disabled = selectedCount === 0
  return (
  <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
    <button type="button" disabled={disabled} onClick={onBlock} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-sm font-semibold text-blue-700 enabled:hover:bg-blue-50 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-60">
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
      </svg>
      Заблокировать
    </button>
    <button type="button" disabled={disabled} onClick={onUnblock} aria-label="Разблокировать" title="Разблокировать" className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 enabled:hover:bg-slate-100 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-60">
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 7.5-2m-3.5 10v2" />
      </svg>
    </button>
    <button type="button" disabled={disabled} onClick={onDelete} aria-label="Удалить выбранных" title="Удалить выбранных" className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 enabled:hover:bg-red-50 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-60">
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />
      </svg>
    </button>
    <button type="button" disabled={!hasUnverified} onClick={onDeleteUnverified} aria-label="Удалить неподтверждённых" title="Удалить неподтверждённых" className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 enabled:hover:bg-red-50 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-60">
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="2" />
        <path d="m3 7 9 6 9-6m-6 7 5 5m0-5-5 5" />
      </svg>
    </button>
  </div>
  )
}

export default UsersToolbar
