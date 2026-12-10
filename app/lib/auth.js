const tokenKey = 'event-platform-token';

function getAuthToken() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage.getItem(tokenKey);
}

function saveAuthToken(token) {
  window.localStorage.setItem(tokenKey, token);
}

function clearAuthToken() {
  window.localStorage.removeItem(tokenKey);
}

export { getAuthToken, saveAuthToken, clearAuthToken };
