import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'

export default function Topbar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className="h-14 border-b border-slate-200 bg-white/70 backdrop-blur sticky top-0 z-40"
    >
      <div className="h-full px-4 flex items-center justify-between">
        <div className="font-semibold text-slate-800">RaahBus Admin</div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-600">{user?.email}</div>
          <button onClick={handleLogout} className="px-3 py-1.5 rounded-md bg-slate-900 text-white text-sm hover:bg-slate-700">Logout</button>
        </div>
      </div>
    </motion.header>
  )
} 