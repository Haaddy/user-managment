import { BASE_URL, jsonHeaders, handleResponse } from './http'

const USERS_URL = `${BASE_URL}/users`

const usersAPI = {
  getAll: () =>
    fetch(USERS_URL, {
      credentials: 'include',
    }).then(handleResponse),

  delete: (id) =>
    fetch(`${USERS_URL}/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    }).then(handleResponse),

  deleteAll: (ids) =>
    Promise.all(ids.map((id) => usersAPI.delete(id))),

  setBlocked: (id, isBlocked) =>
    fetch(`${USERS_URL}/${id}/block`, {
      method: 'PATCH',
      headers: jsonHeaders,
      credentials: 'include',
      body: JSON.stringify({ isBlocked }),
    }).then(handleResponse),
}

export default usersAPI