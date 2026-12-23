import { useCallback, useEffect, useState } from 'react'

function useNotice(timeout = 4000) {
  const [note, setNote] = useState(null)

  useEffect(() => {
    if (!note) return
    const timer = setTimeout(() => setNote(null), timeout)
    return () => clearTimeout(timer)
  }, [note, timeout])

  const showNote = useCallback((type, text) => setNote({ type, text }), [])
  const closeNote = useCallback(() => setNote(null), [])

  return { note, showNote, closeNote }
}

export default useNotice