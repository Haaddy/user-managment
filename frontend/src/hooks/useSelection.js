import { useCallback, useState } from 'react'

function useSelection() {
  const [selectedIds, setSelectedIds] = useState([])

  const toggleUser = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleAll = (ids) => {
    const allSelected = ids.length > 0 && ids.every((id) => selectedIds.includes(id))
    setSelectedIds(allSelected ? [] : ids)
  }

  const clearSelection = useCallback(() => setSelectedIds([]), [])

  return { selectedIds, toggleUser, toggleAll, clearSelection }
}

export default useSelection