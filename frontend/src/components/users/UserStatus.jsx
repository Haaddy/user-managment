const statuses = {
  Active: { label: 'Активен', className: 'bg-emerald-50 text-emerald-800' },
  Blocked: { label: 'Заблокирован', className: 'bg-red-50 text-red-800' },
  Unverified: { label: 'Не подтверждён', className: 'bg-amber-50 text-amber-800' },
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
