function formatMatchDateTime(match) {
  const fallbackDate = match.date || 'Date and time unavailable'

  // checks timestamps exist
  if (!match.timestamp) {
    return `${fallbackDate} (time zone unavailable)`
  }

  // format in seconds from provider; JS expects milliseconds
  const matchDate = new Date (match.timestamp * 1000)

  // checks if valid
  if (Number.isNaN(matchDate.getTime())) {
    return `${fallbackDate} (time zone unavailable)`
  }

  // uses browsers local and timezone; 'Intl'
  // will be used in both match list and details panel to synch format
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(matchDate)
}

export default formatMatchDateTime