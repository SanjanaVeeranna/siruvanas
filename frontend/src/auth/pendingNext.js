// Remembers where someone wanted to go while they log in (survives the email-confirmation round trip).
const KEY = 'siruvanas_next'

export const setPendingNext = (path) => {
  try {
    if (path) sessionStorage.setItem(KEY, path)
    else sessionStorage.removeItem(KEY)
  } catch {
    /* storage unavailable: no problem, they just land on their account page */
  }
}

export const peekPendingNext = () => {
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}

export const clearPendingNext = () => setPendingNext(null)
