import UserStatus from './UserStatus'

function UserTableRow(props) {
  const { name, email, status, lastLogin } = props

  return (
    <tr className="hover:bg-slate-50">
      <td className="px-5 py-4">
        <input type="checkbox" aria-label={`Выбрать пользователя: ${name}`} className="size-4 cursor-pointer accent-blue-700" />
      </td>
      <td className="px-4 py-4 font-medium text-slate-900">{name}</td>
      <td className="px-4 py-4 text-slate-600">{email}</td>
      <td className="px-4 py-4"><UserStatus status={status} /></td>
      <td className="whitespace-nowrap px-4 py-4 text-slate-600 tabular-nums">{lastLogin}</td>
    </tr>
  )
}

export default UserTableRow
