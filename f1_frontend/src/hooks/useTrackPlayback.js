import {useEffect} from "react"

function useTrackPlayback({
  isPlaying,
  points,
  setCurrentIndex,
  setIsPlaying,
  intervalMs = 30
}) {
  useEffect(() => {
    if (!isPlaying || points.length === 0) {
      return
    }

    const interval = setInterval(() => {
      setCurrentIndex((currentIndex) => {
        if (currentIndex >= points.length - 1) {
          setIsPlaying(false)
          return currentIndex
        }

        return currentIndex + 1
      })
    }, intervalMs)

    return () => clearInterval(interval)
  }, [isPlaying, points, setCurrentIndex, setIsPlaying, intervalMs])
}

export default useTrackPlayback