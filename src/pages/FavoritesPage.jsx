import { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import axios from 'axios'

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001'

function FavoritesPage() {
  const { getAccessTokenSilently } = useAuth0()

  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingFavoriteId, setDeletingFavoriteId] =
    useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadFavorites() {
      try {
        setError('')

        const accessToken =
          await getAccessTokenSilently({
            authorizationParams: {
              audience:
                import.meta.env.VITE_AUTH0_AUDIENCE,
            },
          })

        const response = await axios.get(
          `${API_URL}/api/favorites`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        )

        if (isActive) {
          setFavorites(response.data)
        }
      } catch (requestError) {
        if (isActive) {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              'Unable to retrieve favorite teams.',
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    loadFavorites()

    return () => {
      isActive = false
    }
  }, [getAccessTokenSilently])

  async function handleRemoveFavorite(favorite) {
    setDeletingFavoriteId(favorite._id)
    setMessage('')
    setError('')

    try {
      const accessToken =
        await getAccessTokenSilently({
          authorizationParams: {
            audience:
              import.meta.env.VITE_AUTH0_AUDIENCE,
          },
        })

      await axios.delete(
        `${API_URL}/api/favorites/${favorite._id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      )

      setFavorites((currentFavorites) =>
        currentFavorites.filter(
          (currentFavorite) =>
            currentFavorite._id !== favorite._id,
        ),
      )

      setMessage(
        `${favorite.name} was removed from your favorites.`,
      )
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to remove this favorite team.',
      )
    } finally {
      setDeletingFavoriteId(null)
    }
  }

  if (loading) {
    return (
      <p role="status">Loading favorite teams...</p>
    )
  }

  return (
    <section
      className="favorites-page"
      aria-labelledby="favorites-heading"
    >
      <h2 id="favorites-heading">Favorite Teams</h2>

      {message && <p role="status">{message}</p>}

      {error && <p role="alert">{error}</p>}

      {favorites.length === 0 && (
        <p>You have not saved any favorite teams yet.</p>
      )}

      {favorites.length > 0 && (
        <ul className="favorites-list">
          {favorites.map((favorite) => (
            <li key={favorite._id}>
              {favorite.logo && (
                <img
                  className="favorite-team-logo"
                  src={favorite.logo}
                  alt=""
                />
              )}

              <span className="favorite-team-name">
                {favorite.name}
              </span>

              <button
                type="button"
                aria-label={
                  `Remove ${favorite.name} from favorites`
                }
                disabled={deletingFavoriteId !== null}
                onClick={() =>
                  handleRemoveFavorite(favorite)
                }
              >
                {deletingFavoriteId === favorite._id
                  ? 'Removing...'
                  : 'Remove'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default FavoritesPage