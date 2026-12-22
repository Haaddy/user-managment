import UserTableRow from './UserTableRow'

function UsersTable(props) {
  const { users, toggleAll, selectetIds,toggleUser } = props

  const allSelected = users.length > 0 && users.every((u)=> selectetIds.includes(u.id))
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
          <tr>
            <th scope="col" className="w-14 px-5 py-4">
              <input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label="Выбрать всех пользователей" className="size-4 cursor-pointer rounded border-slate-300 accent-blue-700" />
            </th>
            <th scope="col" className="px-4 py-4 font-semibold">Имя</th>
            <th scope="col" className="px-4 py-4 font-semibold">Электронная почта</th>
            <th scope="col" className="px-4 py-4 font-semibold">Статус</th>
            <th scope="col" aria-sort="descending" className="px-4 py-4 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                Последний вход
                <svg className="size-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v15m-6-6 6 6 6-6" />
                </svg>
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {users.map((user) => (
            <UserTableRow
              key={user.id}
              name={user.login}
              email={user.email}
              status={user.isBlocked ? 'Blocked': user.status}
              lastLogin={user.lastLogin}
              checked={selectetIds.includes(user.id)}
              onToggle={toggleUser}
              id={user.id}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UsersTable
