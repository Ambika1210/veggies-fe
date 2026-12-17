import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService.js';
import { superAdminRoute } from '../../../constant/routeConstant.js'
import { ADMIN, SUPERADMIN, SUPER_ADMIN, CUSTOMER, VENDOR } from '../../../constant/enum.js'



const LoginModal = ({ isOpen, onClose }) => {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const FormSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await login({ email, password });
      console.log(response?.user?.role)


      if (response?.user?.role === ADMIN) {
        navigate("/dashboard")
      }
      else if (response?.user?.role === SUPERADMIN || response?.user?.role === SUPER_ADMIN) {
        navigate("/admin/dashboard")
      }
      else if (response?.user?.role === VENDOR) {
        navigate("/vendor-dashboard")
      }
      else {
        navigate("/customer-dashboard")
      }



    } catch (error) {
      console.error(error)
    }
  }


  if (!isOpen) {
    return null
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Login Form</h1>

        <form onSubmit={FormSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => { setEmail(e.target.value) }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              onChange={(e) => { setPassword(e.target.value) }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
            >
              Login
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition duration-200"
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


export default LoginModal;
