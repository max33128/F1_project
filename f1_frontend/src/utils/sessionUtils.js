export function getPodiumClass(position) {
  if (position === 1) return "podium-gold"
  if (position === 2) return "podium-silver"
  if (position === 3) return "podium-bronze"

  return ""
}

export function getTeamColor(teamName) {
  const colors = {
    Mercedes: "#00d2be",
    McLaren: "#ff8700",
    Ferrari: "#dc0000",
    "Red Bull Racing": "#1e41ff",
    "Aston Martin": "#006f62",
    Alpine: "#0090ff",
    Williams: "#005aff",
    "Haas F1 Team": "#b6babd",
    "Racing Bulls": "#2b5cff",
    "Kick Sauber": "#52e252"
  }

  return colors[teamName] || "#7b00ff"
}

export function getTrackViewBox(points) {
  if (!points.length) {
    return "-10000 -10000 20000 20000"
  }

  const xValues = points.map((point) => point.x)
  const yValues = points.map((point) => -point.y)

  const minX = Math.min(...xValues)
  const maxX = Math.max(...xValues)
  const minY = Math.min(...yValues)
  const maxY = Math.max(...yValues)

  const padding = 1000

  return `${minX - padding} ${minY - padding} ${maxX - minX + padding * 2} ${maxY - minY + padding * 2}`
}

export function prepareTelemetryData(data) {
  return data
    .filter((item) => item.speed !== null && item.speed > 20)
    .slice(0, 500)
    .map((item, index) => ({
      index,
      speed: Number(item.speed),
      throttle: Number(item.throttle),
      brake: Number(item.brake)
    }))
}


export function filterTrackPoints(points) {
  const filtered = []

  for (let i = 0; i < points.length; i++) {
    const current = points[i]
    const previous = filtered[filtered.length - 1]

    if (!previous) {
      filtered.push(current)
      continue
    }

    const distance = Math.sqrt(
      (current.x - previous.x) ** 2 +
      (current.y - previous.y) ** 2
    )

    if (distance < 800) {
      filtered.push(current)
    }
  }

  return filtered
}

export function getDriverProgress(currentIndex, pointsLength) {
  if (!pointsLength) {
    return 0
  }

  return Math.round((currentIndex / pointsLength) * 100)
}

export function getMultiTrackViewBox(multiTrackData) {
  const allPoints = multiTrackData.flatMap(
    (driverData) => driverData.points
  )

  return getTrackViewBox(allPoints)
}
