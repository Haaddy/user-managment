import { BASE_URL, jsonHeaders, handleResponse } from './http'

const AUTH_URL = `${BASE_URL}/auth`

const authAPI = {
  register: (data) =>
    fetch(`${AUTH_URL}/register`, {
      method: 'POST',
      headers: jsonHeaders,
      credentials: 'include',
      body: JSON.stringify(data),
    }).then(handleResponse),

  login: (data) =>
    fetch(`${AUTH_URL}/login`, {
      method: 'POST',
      headers: jsonHeaders,
      credentials: 'include',
      body: JSON.stringify(data),
    }).then(handleResponse),

  me: () =>
    fetch(`${AUTH_URL}/me`, {
      credentials: 'include',
    }).then(handleResponse),

  logout: () =>
    fetch(`${AUTH_URL}/logout`, {
      method: 'POST',
      credentials: 'include',
    }).then(handleResponse),

    verify: (token) =>
    fetch(`${AUTH_URL}/verify`, {
      method: 'POST',
      headers: jsonHeaders,
      credentials: 'include',
      body: JSON.stringify({ token }),
    }).then(handleResponse),

    resendVerification: () =>
    fetch(`${AUTH_URL}/resend-verification`, {
      method: 'POST',
      credentials: 'include',
    }).then(handleResponse),
}

export default authAPI