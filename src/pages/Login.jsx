import React, { useEffect, useState } from 'react'
import { isEmail } from '../helpers/validators'
import { useLocalStorage } from '@uidotdev/usehooks'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [users] = useLocalStorage("users", [])
  const [user, setUser] = useLocalStorage("user", null)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailValid, setEmailValid] = useState(null) // null=bosh, true=ok, false=keq

  useEffect(() => {
    if (user != null) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleEmail = (event) => {
    const value = event.target.value
    setEmail(value)
    if (value === '') setEmailValid(null)
    else setEmailValid(isEmail(value))
  }

  const handleLogin = (event) => {
    event.preventDefault()

    if (!isEmail(email)) {
      setEmailValid(false)
      alert('Please enter a valid email.')
      return
    }

    const found = users?.find((u) => u.email === email && u.password === password)

    if (found) {
      setUser({ fullname: found.fullname, email: found.email })
      navigate('/dashboard')
    } else {
      alert('Invalid credentials!')
    }
  }

  return (
    <div className="min-h-[calc(100vh-160px)] bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-md">
          <div className="rounded-3xl border border-gray-200 bg-white shadow-lg p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
              <p className="text-sm text-gray-500">Welcome back — please enter your details</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input type="email" name="email" value={email} onChange={handleEmail} placeholder="Email address"  className={`w-full rounded-xl border bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                    emailValid === null
                      ? 'border-gray-300 focus:ring-gray-900'
                      : emailValid
                      ? 'border-green-500 focus:ring-green-500'
                      : 'border-red-500 focus:ring-red-500'
                  }`}
                  aria-invalid={emailValid === false}/>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16v12H4z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </div>

              <div className="relative">
                <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"/>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>

              <button type="submit" className="w-full rounded-xl bg-gray-900 text-white py-2.5 text-sm font-medium transition hover:bg-black">
                Sign in
              </button>
            </form>

            <div className="mt-4 text-center text-xs text-gray-500">
              By continuing you agree to our terms & privacy policy.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
