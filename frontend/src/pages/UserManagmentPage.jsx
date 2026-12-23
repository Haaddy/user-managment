import UsersHeader from '../components/users/UsersHeader'
import UsersToolbar from '../components/users/UsersToolbar'
import UsersTable from '../components/users/UsersTable'
import UserNotice from '../components/users/UserNotice'
import useUserManagement from '../hooks/useUserManagement'
import VerifyEmailModal from '../components/users/VerifyEmailModal'


function UserManagmentPage() {
  const {
    note, closeNote, logout,
    currentUser, isResending, resendVerification,
    showVerifyModal, verifyEmail, closeVerifyModal,
    users, selectedIds, hasUnverified,
    toggleAll, toggleUser,
    deleteSelected, deleteUnverified, blockSelected, unblockSelected,
  } = useUserManagement()


  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <UsersHeader logout={logout}
        currentUser={currentUser}
        onResendVerification={resendVerification}
        isResending={isResending}/>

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
          <UsersToolbar 
            hasUnverified={hasUnverified}
            onBlock = {blockSelected}
            onUnblock ={unblockSelected}
            onDelete={deleteSelected}
            onDeleteUnverified={deleteUnverified}
            selectedCount = {selectedIds.length}
            />
          <UsersTable users={users} 
            toggleAll={toggleAll}
            selectetIds={selectedIds}
            toggleUser={toggleUser}/>
        </section>
      </main>
      {showVerifyModal && (
        <VerifyEmailModal email={verifyEmail} onClose={closeVerifyModal} />
      )}

      {note && (
        <UserNotice
          type={note.type}
          message={note.text}
          onClose={closeNote}
        />
      )}
    </div>
  )
}

export default UserManagmentPage
