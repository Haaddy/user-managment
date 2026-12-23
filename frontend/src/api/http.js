export const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export const jsonHeaders = {
  'Content-Type': 'application/json',
}

export function handleResponse(response) {
  return response
    .json()
    .catch(() => null)
    .then((data) => {
      if (!response.ok) {
        const error = new Error(data?.error || 'Ошибка запроса')
        error.status = response.status
        throw error
      }
      return data
    })
}