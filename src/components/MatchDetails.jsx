import formatMatchDateTime from "../utils/formatMatchDateTime.js"

function MatchDetails({ match }) {
  if (!match) {
    return (
      <section className="match-details">
        <h2>Match Details</h2>
        <p>Select a match to view its details.</p>
      </section>
    )
  }

  const hasScore = 
    match.score.home !== null && match.score.away !== null

  return (
    <section className="match-details">
      <h2>Match Details</h2>

      <h3>{match.homeTeam.name} vs. {match.awayTeam.name}</h3>

      {match.status === 'complete' && hasScore ? (
        <p>Final score: {match.score.home} - {match.score.away}</p>
      ) : (
        <p>{match.displayStatus}</p>
      )}

      {/* card and details panel synched */}
      <p>Your local date and time: {formatMatchDateTime(match)}</p>

      <p>Venue: {match.venue.name || 'Venue not available'}</p>

      <p>Location: {match.venue.location || 'Location not available'}</p>
    </section>
  )
}

export default MatchDetails