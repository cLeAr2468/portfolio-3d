import { useEffect, useMemo, useState } from 'react'
import { Star, LogIn, LogOut } from 'lucide-react'
import { auth, db, googleProvider, isFirebaseConfigured } from '@/lib/firebase'
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import {
  onValue,
  ref,
  serverTimestamp,
  update,
} from 'firebase/database'

function StarPicker({ value, onChange, disabled }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = n <= (hover || value)
        return (
          <button
            key={n}
            type="button"
            disabled={disabled}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange(n)}
            className="p-0.5 disabled:cursor-not-allowed"
            aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
          >
            <Star
              className={`h-5 w-5 transition-colors ${active ? 'fill-accent text-accent' : 'text-text-dim'}`}
            />
          </button>
        )
      })}
    </div>
  )
}

export default function ProjectRating({ projectSlug, projectName }) {
  const [user, setUser] = useState(null)
  const [ratings, setRatings] = useState([])
  const [myRating, setMyRating] = useState(0)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, (u) => setUser(u))
  }, [])

  useEffect(() => {
    if (!db) return
    const ratingsRef = ref(db, `projectRatings/${projectSlug}`)
    return onValue(
      ratingsRef,
      (snap) => {
        const val = snap.val() || {}
        const items = Object.entries(val).map(([id, data]) => ({ id, ...data }))
        setRatings(items)
      },
      (e) => {
        setError(e?.message || 'Could not load ratings.')
      }
    )
  }, [projectSlug])

  useEffect(() => {
    if (!user) { setMyRating(0); return }
    const mine = ratings.find((r) => r.userId === user.uid)
    setMyRating(mine?.rating || 0)
  }, [ratings, user])

  const avg = useMemo(() => {
    if (!ratings.length) return 0
    return ratings.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / ratings.length
  }, [ratings])

  const handleLogin = async () => {
    setError('')
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (e) {
      setError(e?.message || 'Login failed.')
    }
  }

  const handleLogout = async () => {
    setError('')
    try { await signOut(auth) } catch (e) { setError(e?.message || 'Logout failed.') }
  }

  const handleRate = async (value) => {
    if (!user || !db) return
    setSaving(true)
    setError('')
    try {
      const existing = ratings.find((r) => r.userId === user.uid)
      await update(ref(db), {
        [`projectRatings/${projectSlug}/${user.uid}`]: {
          projectSlug,
          projectName,
          userId: user.uid,
          userName: user.displayName || '',
          userEmail: user.email || '',
          userPhoto: user.photoURL || '',
          rating: value,
          createdAt: existing?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      })
      setMyRating(value)
    } catch (e) {
      setError(e?.message || 'Could not save rating.')
    } finally {
      setSaving(false)
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <div className="mt-6 rounded-xl border border-border/60 bg-bg-elevated/30 px-4 py-3">
        <p className="text-[12px] text-text-dim">Ratings unavailable (Firebase not configured).</p>
      </div>
    )
  }

  return (
    <div className="mt-6 rounded-xl border border-border/60 bg-bg-elevated/30 px-4 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-text-dim mb-1">Project rating</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className={`h-4 w-4 ${n <= Math.round(avg) && avg > 0 ? 'fill-accent text-accent' : 'text-text-dim/60'}`} />
              ))}
            </div>
            <span className="text-[13px] text-text-muted">
              {avg ? avg.toFixed(1) : 'No ratings yet'}{ratings.length ? ` (${ratings.length})` : ''}
            </span>
          </div>
        </div>

        {user ? (
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-[12px] text-text-dim hover:text-text transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        ) : (
          <button
            type="button"
            onClick={handleLogin}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-2 text-[12px] text-text-muted hover:text-accent hover:border-accent/40 transition-all"
          >
            <LogIn className="h-3.5 w-3.5" />
            Sign in with Google to rate
          </button>
        )}
      </div>

      {user && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-[12px] text-text-muted">Your rating:</span>
          <StarPicker value={myRating} onChange={handleRate} disabled={saving} />
          <span className="text-[12px] text-text-dim">
            {saving ? 'Saving...' : myRating ? `You rated this ${myRating}/5` : 'Click a star'}
          </span>
        </div>
      )}

      {user && (
        <p className="mt-2 text-[11px] text-text-dim">
          Signed in as {user.displayName || user.email}
        </p>
      )}

      {error && <p className="mt-2 text-[12px] text-red-400">{error}</p>}
    </div>
  )
}
