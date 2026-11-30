import {useCallback, useMemo} from "react"
import {useParams} from "react-router-dom"

import TelemetryViewer from "../components/session/TelemetryViewer"
import TelemetryComparison from "../components/session/TelemetryComparison"
import TyreStrategy from "../components/session/TyreStrategy"
import TrackMap from "../components/session/TrackMap"
import MultiDriverReplay from "../components/session/MultiDriverReplay"
import ResultsTable from "../components/session/ResultsTable"

import useSessionData from "../hooks/useSessionData"
import useTelemetry from "../hooks/useTelemetry"
import useTrackMap from "../hooks/useTrackMap"
import useTrackPlayback from "../hooks/useTrackPlayback"
import useMultiTrackPlayback from "../hooks/useMultiTrackPlayback"
import useDrivers from "../hooks/useDrivers"

import LapTimePredictor from "../components/session/LapTimePredictor"

import {
    getPodiumClass,
    getTrackViewBox,
    getDriverProgress,
    getMultiTrackViewBox
} from "../utils/sessionUtils"

import FeatureImportanceChart from "../components/ml/FeatureImportanceChart"

function SessionDetails() {
    const {sessionKey} = useParams()

    const {
        results,
        drivers,
        stints,
        fastestDriver,
        loading
    } = useSessionData(sessionKey)

    const {
        getDriverByNumber,
        getDriverTeamColor
    } = useDrivers(drivers)

    const {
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
    } = useTelemetry(sessionKey)

    const {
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
    } = useTrackMap(sessionKey)

    useTrackPlayback({
        isPlaying: isPlayingTrack,
        points: trackPoints,
        setCurrentIndex: setCurrentTrackIndex,
        setIsPlaying: setIsPlayingTrack
    })

    useMultiTrackPlayback({
        isPlaying: isMultiPlaying,
        multiTrackData,
        setCurrentIndex: setMultiTrackIndex,
        setIsPlaying: setIsMultiPlaying
    })

    const calculateDriverProgress = useCallback(
        (driverData) => {
            return getDriverProgress(
                multiTrackIndex,
                driverData.points.length
            )
        },
        [multiTrackIndex]
    )

    const multiTrackViewBox = useMemo(() => {
        return getMultiTrackViewBox(multiTrackData)
    }, [multiTrackData])

    if (loading) {
        return (
            <div className="loading-screen">
                <h2>Loading session data...</h2>
            </div>
        )
    }

    return (
        <div className="sessions-page">
            <h1 className="page-title">
                SESSION RESULTS
            </h1>

            <TelemetryViewer
                results={results}
                selectedDriver={selectedDriver}
                setSelectedDriver={setSelectedDriver}
                telemetry={telemetry}
                handleLoadTelemetry={handleLoadTelemetry}
                getDriverByNumber={getDriverByNumber}
            />

            <TelemetryComparison
                results={results}
                compareDriver1={compareDriver1}
                setCompareDriver1={setCompareDriver1}
                compareDriver2={compareDriver2}
                setCompareDriver2={setCompareDriver2}
                comparisonTelemetry={comparisonTelemetry}
                handleCompareTelemetry={handleCompareTelemetry}
                getDriverByNumber={getDriverByNumber}
            />

            <LapTimePredictor
                results={results}
                getDriverByNumber={getDriverByNumber}
                sessionKey={sessionKey}
            />

            <FeatureImportanceChart />


            <TyreStrategy
                stints={stints}
                getDriverByNumber={getDriverByNumber}
            />

            <TrackMap
                results={results}
                mapDriver={mapDriver}
                setMapDriver={setMapDriver}
                handleLoadTrackMap={handleLoadTrackMap}
                setIsPlayingTrack={setIsPlayingTrack}
                trackPoints={trackPoints}
                currentTrackIndex={currentTrackIndex}
                getTrackViewBox={getTrackViewBox}
                getDriverByNumber={getDriverByNumber}
                isTrackLoading={isTrackLoading}
                trackError={trackError}
            />

            <MultiDriverReplay
                results={results}
                multiTrackDrivers={multiTrackDrivers}
                setMultiTrackDrivers={setMultiTrackDrivers}
                multiTrackData={multiTrackData}
                multiTrackIndex={multiTrackIndex}
                handleLoadMultiTrackMap={handleLoadMultiTrackMap}
                setIsMultiPlaying={setIsMultiPlaying}
                getDriverByNumber={getDriverByNumber}
                getTeamColor={getDriverTeamColor}
                getMultiTrackViewBox={multiTrackViewBox}
                getDriverProgress={calculateDriverProgress}
                isMultiTrackLoading={isMultiTrackLoading}
                trackError={trackError}
            />

            <ResultsTable
                results={results}
                getDriverByNumber={getDriverByNumber}
                getPodiumClass={getPodiumClass}
                fastestDriver={fastestDriver}
            />
        </div>
    )
}

export default SessionDetails