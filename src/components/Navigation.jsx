import { useAuth0 } from '@auth0/auth0-react'
import { NavLink } from 'react-router-dom'

function Navigation() {
  const { isAuthenticated, isLoading } = useAuth0()

  return (
    <nav className="app-nav" aria-label="Primary navigation">
      <NavLink to="/">Search</NavLink>

      {!isLoading && isAuthenticated && (
        <NavLink to="/favorites">Favorites</NavLink>
      )}
    </nav>
  )
}

export default Navigation