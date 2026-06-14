import { useState } from 'react'
import PortfolioApp from './PortfolioApp'
import { AdminPanel } from './AdminPanel'
import { Settings, X } from 'lucide-react'

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false)

  if (isAdmin) {
    return (
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setIsAdmin(false)}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            padding: '12px',
            background: 'var(--panel-bg)',
            border: '1px solid var(--panel-border)',
            borderRadius: '50%',
            cursor: 'pointer',
            color: 'var(--text-primary)'
          }}
        >
          <X size={20} />
        </button>
        <AdminPanel />
      </div>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setIsAdmin(true)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
          padding: '16px',
          background: 'linear-gradient(135deg, var(--accent-strong), var(--accent-secondary))',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          color: '#06111a',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        <Settings size={24} />
      </button>
      <PortfolioApp />
    </div>
  )
}

export default App

