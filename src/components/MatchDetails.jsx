import { useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import axios from 'axios'

import formatMatchDateTime from '../utils/formatMatchDateTime.js'

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001'

function MatchDetails({ match }) {
  const {
    getAccessTokenSilently,
    isAuthenticated,
  } = useAuth0()

  const [savingTeamId, setSavingTeamId] = useState(null)
  const [favoriteMessage, setFavoriteMessage] = useState('')
  const [favoriteError, setFavoriteError] = useState('')

  if (!match) {
    return (
      <section className="match-details">
        <h2>Match Details</h2>
        <p>Select a match to view its details.</p>
      </section>
    )
  }

  async function handleFavoriteTeam(team) {
    if (!team?.id) {
      setFavoriteMessage('')
      setFavoriteError(
        'This team does not have a valid team ID.',
      )
      return
    }

    setSavingTeamId(team.id)
    setFavoriteMessage('')
    setFavoriteError('')

    try {
      const accessToken =
        await getAccessTokenSilently({
          authorizationParams: {
            audience:
              import.meta.env.VITE_AUTH0_AUDIENCE,
          },
        })

      const response = await axios.post(
        `${API_URL}/api/favorites`,
        {
          teamId: team.id,
          name: team.name,
          logo: team.logo,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      )

      setFavoriteMessage(
        `${response.data.name} was added to your favorites.`,
      )
    } catch (requestError) {
      setFavoriteError(
        requestError.response?.data?.message ||
          'Unable to save this favorite team.',
      )
    } finally {
      setSavingTeamId(null)
    }
  }

  const hasScore =
    match.score.home !== null &&
    match.score.away !== null

  const isSaving = savingTeamId !== null

  return (
    <section className="match-details">
      <h2>Match Details</h2>

      <h3>
        {match.homeTeam.name} vs. {match.awayTeam.name}
      </h3>

      {match.status === 'complete' && hasScore ? (
        <p>
          Final score: {match.score.home} - {match.score.away}
        </p>
      ) : (
        <p>{match.displayStatus}</p>
      )}

      <p>
        Your local date and time:{' '}
        {formatMatchDateTime(match)}
      </p>

      <p>
        Venue: {match.venue.name || 'Venue not available'}
      </p>

      <p>
        Location:{' '}
        {match.venue.location || 'Location not available'}
      </p>

      {isAuthenticated && (
        <div className="favorite-actions">
          <h4>Save a favorite team</h4>

          <div className="favorite-action-buttons">
            <button
              type="button"
              disabled={isSaving || !match.homeTeam.id}
              onClick={() =>
                handleFavoriteTeam(match.homeTeam)
              }
            >
              {savingTeamId === match.homeTeam.id
                ? 'Saving...'
                : `Favorite ${match.homeTeam.name}`}
            </button>

            <button
              type="button"
              disabled={isSaving || !match.awayTeam.id}
              onClick={() =>
                handleFavoriteTeam(match.awayTeam)
              }
            >
              {savingTeamId === match.awayTeam.id
                ? 'Saving...'
                : `Favorite ${match.awayTeam.name}`}
            </button>
          </div>

          {favoriteMessage && (
            <p role="status">{favoriteMessage}</p>
          )}

          {favoriteError && (
            <p role="alert">{favoriteError}</p>
          )}
        </div>
      )}
    </section>
  )
}

export default MatchDetails