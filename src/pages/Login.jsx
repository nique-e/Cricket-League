
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('organizer')

  const handleLogin = (e) => {
  e.preventDefault()

  if (role === 'organizer') {
    navigate('/organizer-dashboard')
  } else if (role === 'viewer') {
    navigate('/viewer-dashboard')
  }
}

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-5 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">
            <span className="text-green-500">LEAGUE</span> CRICKET
          </h1>

          <h2 className="text-2xl font-bold mt-6 text-slate-800">
            Welcome Back!
          </h2>

          <p className="text-slate-500 mt-2">
            Login to your account
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Login As
            </label>

                    <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
        >
          <option value="organizer">Organizer</option>
          <option value="viewer">Viewer</option>
        </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold"
          >
            Login
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?

          <Link
            to="/register"
            className="text-green-600 font-bold ml-1 hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login
