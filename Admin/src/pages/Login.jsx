import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import {backendurl} from '../App'


const Login = ({setToken}) => {
  const [email, setEmail] = useState('Admin1234@gmail.com')
  const [password, setPassword] = useState('qwerty@1234')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(backendurl +'/api/user/adminlogin', { email, password })
     console.log(response)
      if (response.data.success) {
        setToken(response.data.token)
    
        toast.success('Login successful')
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
    }
     


  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 text-center mb-2">Admin Panel</h1>
        <p className="text-neutral-600 text-center mb-8">Sign in to continue</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
              placeholder="admin@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
              placeholder="Enter Password"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-neutral-900 text-white py-3.5 rounded-xl font-medium text-lg hover:bg-neutral-800 transition"
          >
            Login Admin
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
