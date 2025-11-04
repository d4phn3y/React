import React, { useState } from 'react'
import { isEmail, matchPasswords } from '../helpers/validators'
import { useLocalStorage } from '@uidotdev/usehooks'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [users, setUsers] = useLocalStorage("users", [])
  const navigate = useNavigate()

  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [emailValid, setEmailValid] = useState(null) // null=bosh, true=ok, false=keq

  const handleEmail = (event) => {
    const value = event.target.value
    setEmail(value)
    if (value === '') setEmailValid(null)
    else setEmailValid(isEmail(value))
  }

  const handleRegister = (event) => {
    event.preventDefault()

    if (!isEmail(email)) {
      setEmailValid(false)
      alert('Please enter a valid email.')
      return
    }

    if (!matchPasswords(password, repeatPassword)) {
      alert('Passwords do not match')
      return
    }

    const exists = users?.some((u) => u.email === email)
    if (exists) {
      alert(`User with ${email} already exists! Please try a different email address.`)
      return
    }

    const newUser = { fullname, email, password }
    setUsers([...(users || []), newUser])

    alert(`User ${fullname} was registered successfully.`)
    navigate('/login')
  }

  return (
    <div className="min-h-[calc(100vh-160px)] bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-md">
          <div className="rounded-3xl border border-gray-200 bg-white shadow-lg p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-semibold tracking-tight">Create account</h2>
              <p className="text-sm text-gray-500">It takes less than a minute.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative">
                <input type="text" name="fullname" value={fullname} onChange={(e) => setFullname(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"/>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21a8 8 0 1 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <div className="relative">
                <input type="email" name="email" value={email} onChange={handleEmail} placeholder="Email address" className={`w-full rounded-xl border bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                    emailValid === null
                      ? 'border-gray-300 focus:ring-gray-900'
                      : emailValid
                      ? 'border-green-500 focus:ring-green-500'
                      : 'border-red-500 focus:ring-red-500'
                  }`}
                  aria-invalid={emailValid === false}
                />
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="6" width="18" height="12" rx="2" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"/>
                  <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>

                <div className="relative">
                  <input type="password" name="repeat_password" value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} placeholder="Repeat password" className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"/>
                  <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>

              <button type="submit" className="w-full rounded-xl bg-gray-900 text-white py-2.5 text-sm font-medium transition hover:bg-black">
                Create account
              </button>

              <p className="text-center text-xs text-gray-500">
                By signing up you agree to our terms & privacy policy.
              </p>
              <p className="text-center text-sm">
                Already have an account?{' '}
                <a href="/login" className="text-gray-900 underline underline-offset-4">
                  Sign in
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
