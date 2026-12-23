function VerifyEmailModal(props) {
    const { email, onClose }=props
    return (
        <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
        onClick={onClose}
        onKeyDown={(event) => {
            if (event.key === 'Escape') onClose()
        }}>
        <div role="dialog" aria-modal="true" aria-labelledby="verify-email-title" className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start gap-3">
            <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
                </svg>
            </span>

            <div className="min-w-0">
                <h2 id="verify-email-title" className="text-lg font-semibold text-slate-900">
                    Подтвердите почту
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                    Мы отправили письмо со ссылкой для подтверждения
                    {email ? ` на ${email}` : ''}. Перейдите по ссылке из письма,
                    чтобы активировать аккаунт.
                </p>
            </div>
            </div>

            <button
                type="button"
                onClick={onClose}
                autoFocus
                className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:outline-blue-600">
                Понятно
            </button>
        </div>
        </div>
    )
}

export default VerifyEmailModal