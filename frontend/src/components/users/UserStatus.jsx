const statuses = {
  active: { label: 'Активен', className: 'bg-emerald-50 text-emerald-800' },
  blocked: { label: 'Заблокирован', className: 'bg-red-50 text-red-800' },
  unverified: { label: 'Не подтверждён', className: 'bg-amber-50 text-amber-800' },
}

function UserStatus(props) {
  const { status } = props
  const { label, className } = statuses[status]

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>
      {label}
    </span>
  )
}

export default UserStatus
