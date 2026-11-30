import {useEffect} from "react"

function useMultiTrackPlayback({
    isPlaying,
    multiTrackData,
    setCurrentIndex,
    setIsPlaying
}) {
    useEffect(() => {
        if (!isPlaying || multiTrackData.length === 0) {
            return
        }

        const interval = setInterval(() => {
            setCurrentIndex((currentIndex) => {
                const maxLength = Math.min(
                    ...multiTrackData.map(
                        (driverData) => driverData.points.length
                    )
                )

                if (currentIndex >= maxLength - 1) {
                    setIsPlaying(false)
                    return currentIndex
                }

                return currentIndex + 1
            })
        }, 30)

        return () => clearInterval(interval)
    }, [
        isPlaying,
        multiTrackData,
        setCurrentIndex,
        setIsPlaying
    ])
}

export default useMultiTrackPlayback
