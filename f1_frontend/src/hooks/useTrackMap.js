import {useState} from "react"

import {getDriverLocation} from "../api/locationApi"
import {filterTrackPoints} from "../utils/sessionUtils"

function useTrackMap(sessionKey) {
    const [mapDriver, setMapDriver] = useState("")
    const [trackPoints, setTrackPoints] = useState([])
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
    const [isPlayingTrack, setIsPlayingTrack] = useState(false)

    const [multiTrackDrivers, setMultiTrackDrivers] = useState([])
    const [multiTrackData, setMultiTrackData] = useState([])
    const [multiTrackIndex, setMultiTrackIndex] = useState(0)
    const [isMultiPlaying, setIsMultiPlaying] = useState(false)

    const [isTrackLoading, setIsTrackLoading] = useState(false)
    const [isMultiTrackLoading, setIsMultiTrackLoading] = useState(false)
    const [trackError, setTrackError] = useState(null)

    async function handleLoadTrackMap() {
        if (!mapDriver) {
            return
        }

        try {
            setIsTrackLoading(true)
            setTrackError(null)

            const data = await getDriverLocation(sessionKey, mapDriver)

            const validPoints = filterTrackPoints(
                data.filter((item) => item.x !== 0 && item.y !== 0)
            )

            setTrackPoints(validPoints)
            setCurrentTrackIndex(0)
            setIsPlayingTrack(false)
        } catch (error) {
            console.error(error)
            setTrackError("Failed to load track map.")
        } finally {
            setIsTrackLoading(false)
        }
    }

    async function handleLoadMultiTrackMap() {
        if (multiTrackDrivers.length === 0) {
            return
        }

        try {
            setIsMultiTrackLoading(true)
            setTrackError(null)

            const loadedDrivers = await Promise.all(
                multiTrackDrivers.map(async (driverNumber) => {
                    const data = await getDriverLocation(sessionKey, driverNumber)

                    const points = filterTrackPoints(
                        data
                            .filter((item) => item.x !== 0 && item.y !== 0)
                            .filter((_, index) => index % 5 === 0)
                    )

                    return {
                        driverNumber,
                        points
                    }
                })
            )

            setMultiTrackData(loadedDrivers)
            setMultiTrackIndex(0)
            setIsMultiPlaying(false)
        } catch (error) {
            console.error(error)
            setTrackError("Failed to load multi driver replay.")
        } finally {
            setIsMultiTrackLoading(false)
        }
    }

    return {
        mapDriver,
        setMapDriver,
        trackPoints,
        currentTrackIndex,
        setCurrentTrackIndex,
        isPlayingTrack,
        setIsPlayingTrack,

        multiTrackDrivers,
        setMultiTrackDrivers,
        multiTrackData,
        multiTrackIndex,
        setMultiTrackIndex,
        isMultiPlaying,
        setIsMultiPlaying,

        isTrackLoading,
        isMultiTrackLoading,
        trackError,

        handleLoadTrackMap,
        handleLoadMultiTrackMap
    }
}

export default useTrackMap