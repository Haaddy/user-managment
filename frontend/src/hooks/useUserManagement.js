import useNotice from './useNotice'
import useAuth from './useAuth'
import useSelection from './useSelection'
import useUsers from './useUsers'
import useEmailVerification from './useEmailVerification'

function useUserManagement() {
  const { note, showNote, closeNote } = useNotice()
  const { currentUser, logout } = useAuth()
  const {
    showModal,
    email,
    closeModal,
    isResending,
    resend,
  } = useEmailVerification({ showNote })
  const { selectedIds, toggleUser, toggleAll: toggleSelection, clearSelection } = useSelection()
  const { users, deleteUsers, updateBlocked } = useUsers({
    currentUser,
    showNote,
    clearSelection,
  })

  const hasUnverified = users.some((u) => u.status === 'Unverified')
  const toggleAll = () => toggleSelection(users.map((u) => u.id))

  const deleteSelected = () => deleteUsers([...selectedIds])

  const deleteUnverified = () => {
    const ids = users.filter((u) => u.status === 'Unverified').map((u) => u.id)
    deleteUsers(ids)
  }

  const blockSelected = () => {
    const ids = users
      .filter((u) => selectedIds.includes(u.id) && !u.isBlocked)
      .map((u) => u.id)
    updateBlocked(ids, true)
  }

  const unblockSelected = () => {
    const ids = users
      .filter((u) => selectedIds.includes(u.id) && u.isBlocked)
      .map((u) => u.id)
    updateBlocked(ids, false)
  }

  return {
    note, closeNote, logout,
    currentUser,
    showVerifyModal: showModal,
    verifyEmail: email,
    closeVerifyModal: closeModal,
    isResending,
    resendVerification: resend,
    users, selectedIds, hasUnverified,
    toggleAll, toggleUser,
    deleteSelected, deleteUnverified, blockSelected, unblockSelected,
  }
}

export default useUserManagement