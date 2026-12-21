import UsersHeader from '../components/users/UsersHeader'
import UsersToolbar from '../components/users/UsersToolbar'
import UsersTable from '../components/users/UsersTable'

const users = [
  { id: 1, name: 'Анна Смирнова', email: 'anna@example.com', status: 'active', lastLogin: '20.12.2026, 14:32' },
  { id: 2, name: 'Иван Петров', email: 'ivan@example.com', status: 'active', lastLogin: '20.12.2026, 11:15' },
  { id: 3, name: 'Мария Козлова', email: 'maria@example.com', status: 'blocked', lastLogin: '19.12.2026, 09:40' },
  { id: 4, name: 'Алексей Орлов', email: 'alex@example.com', status: 'unverified', lastLogin: '18.12.2026, 16:08' },
]

function UserManagmentPage() {
  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <UsersHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
        <div className="mb-6 grid gap-2">
          <h1 className="text-3xl! font-semibold! leading-tight! tracking-tight! text-slate-900">
            Пользователи
          </h1>
          <p className="text-sm leading-6 text-slate-600">
            Просматривайте аккаунты и управляйте их статусами.
          </p>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" aria-label="Список пользователей">
          <UsersToolbar />
          <UsersTable users={users} />
        </section>
      </main>
    </div>
  )
}

export default UserManagmentPage
