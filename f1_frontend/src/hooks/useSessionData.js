import {useEffect, useState} from "react"

import {getSessionResult} from "../api/sessionDetailsApi"
import {getDriversFromDb} from "../api/driversApi"
import {getSessionLaps} from "../api/lapsApi"
import {getSessionStints} from "../api/stintsApi"

function useSessionData(sessionKey) {
    const [results, setResults] = useState([])
    const [drivers, setDrivers] = useState([])
    const [stints, setStints] = useState([])
    const [fastestDriver, setFastestDriver] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadResults() {
            try {
                setLoading(true)

                const data = await getSessionResult(sessionKey)
                const driversData = await getDriversFromDb()
                const lapsData = await getSessionLaps(sessionKey)
                const stintsData = await getSessionStints(sessionKey)

                const validLaps = lapsData.filter(
                    (lap) => lap.lap_duration !== null
                )

                const fastestLap = validLaps.reduce(
                    (fastest, current) => {
                        if (!fastest) {
                            return current
                        }

                        return current.lap_duration < fastest.lap_duration
                            ? current
                            : fastest
                    },
                    null
                )

                setResults(data)
                setDrivers(driversData)
                setStints(stintsData)
                setFastestDriver(fastestLap?.driver_number)
                setLoading(false)
            } catch (error) {
                console.error(error)
                setLoading(false)
            }
        }

        loadResults()
    }, [sessionKey])

    return {
        results,
        drivers,
        stints,
        fastestDriver,
        loading
    }
}

export default useSessionData
