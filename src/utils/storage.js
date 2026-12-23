// Browser-only storage for this academic demonstration. Do not store real passwords or sensitive data.
export function readStore(key, fallback = []) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback }
  catch { return fallback }
}
export function writeStore(key, value) { localStorage.setItem(key, JSON.stringify(value)) }
export function readUserProfile(user) {
  if (!user?.email) return null
  const key = `ws_profile_${encodeURIComponent(user.email.trim().toLowerCase())}`
  const profile = readStore(key, null)
  if (profile) return profile
  const legacyProfile = readStore('ws_profile', null)
  if (legacyProfile?.email?.trim().toLowerCase() === user.email.trim().toLowerCase()) {
    writeStore(key, legacyProfile)
    return legacyProfile
  }
  return null
}
export function writeUserProfile(user, profile) {
  if (!user?.email) return
  writeStore(`ws_profile_${encodeURIComponent(user.email.trim().toLowerCase())}`, profile)
}
export function nextId(items) { return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1 }
