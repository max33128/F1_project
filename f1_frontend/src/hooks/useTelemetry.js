import {useState} from "react"

import {getCarData} from "../api/telemetryApi"
import {prepareTelemetryData} from "../utils/sessionUtils"

function useTelemetry(sessionKey) {
    const [selectedDriver, setSelectedDriver] = useState("")
    const [telemetry, setTelemetry] = useState([])

    const [compareDriver1, setCompareDriver1] = useState("")
    const [compareDriver2, setCompareDriver2] = useState("")
    const [comparisonTelemetry, setComparisonTelemetry] = useState([])

    async function handleLoadTelemetry() {
        if (!selectedDriver) {
            return
        }

        try {
            const data = await getCarData(sessionKey, selectedDriver)
            const preparedData = prepareTelemetryData(data)

            setTelemetry(preparedData)
        } catch (error) {
            console.error(error)
        }
    }

    async function handleCompareTelemetry() {
        if (!compareDriver1 || !compareDriver2) {
            return
        }

        try {
            const data1 = await getCarData(sessionKey, compareDriver1)
            const data2 = await getCarData(sessionKey, compareDriver2)

            const prepared1 = prepareTelemetryData(data1)
            const prepared2 = prepareTelemetryData(data2)

            const minLength = Math.min(
                prepared1.length,
                prepared2.length
            )

            const mergedData = Array.from({
                length: minLength
            }).map((_, index) => ({
                index,
                driver1Speed: prepared1[index].speed,
                driver2Speed: prepared2[index].speed
            }))

            setComparisonTelemetry(mergedData)
        } catch (error) {
            console.error(error)
        }
    }

    return {
        selectedDriver,
        setSelectedDriver,
        telemetry,
        compareDriver1,
        setCompareDriver1,
        compareDriver2,
        setCompareDriver2,
        comparisonTelemetry,
        handleLoadTelemetry,
        handleCompareTelemetry
    }
}

export default useTelemetry