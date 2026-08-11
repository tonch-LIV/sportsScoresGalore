import { useAuth0 } from "@auth0/auth0-react";

function AuthControls() {
  const {
    error,  // if session cannot be restored / cannot authenticate
    isAuthenticated,  // true after logged in
    isLoading,  // checking is session already exist
    loginWithRedirect,  // browser sent to auth0's login portal
    logout, //ends session; `returnTo`...
    user,  // profile info
  } = useAuth0()

  if (isLoading) {
    return <p role="status">Checking login status...</p>
  }

  if (error) {
    return (
      <p role="alert">
        Authentication error: {error.message}
      </p>
    )
  }

  if(!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={() => loginWithRedirect()}
      >
        Log in
      </button>
    )
  }

  const displayName = 
    user?.name || user?.email || 'Authenticated user'

  return (
    <div className="auth-controls">
      {user?.picture && (
        <img
          className="auth-avatar"
          src={user.picture}
          alt={`${displayName} profile`}
        />
      )}

      <p>
        Signed in as <strong>{displayName}</strong>
      </p>

      <button
        type="button"
        onClick={() =>
          logout({
            logoutParams: {
              returnTo: window.location.origin,
            },
          })
        }
      >
        Log out
      </button>
    </div>
  )
}

export default AuthControls
