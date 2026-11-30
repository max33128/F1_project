function TrackMap({
    results,
    mapDriver,
    setMapDriver,
    handleLoadTrackMap,
    setIsPlayingTrack,
    trackPoints,
    currentTrackIndex,
    getTrackViewBox,
    getDriverByNumber,
    isTrackLoading,
    trackError
}) {
    return (
        <div className="telemetry-section">
            <h2>TRACK MAP</h2>

            <div className="telemetry-controls">
                <select
                    value={mapDriver}
                    onChange={(event) => setMapDriver(event.target.value)}
                    disabled={isTrackLoading}
                >
                    <option value="">
                        Select driver
                    </option>

                    {results.map((result) => {
                        const driver = getDriverByNumber(result.driver_number)

                        return (
                            <option
                                key={result.driver_number}
                                value={result.driver_number}
                            >
                                {driver?.full_name || `#${result.driver_number}`}
                            </option>
                        )
                    })}
                </select>

                <button
                    onClick={handleLoadTrackMap}
                    disabled={!mapDriver || isTrackLoading}
                >
                    {isTrackLoading ? "LOADING..." : "LOAD TRACK MAP"}
                </button>

                <button
                    onClick={() => setIsPlayingTrack(true)}
                    disabled={trackPoints.length === 0 || isTrackLoading}
                >
                    PLAY LAP
                </button>
            </div>

            {trackError && (
                <p className="error-message">
                    {trackError}
                </p>
            )}

            <div className="track-map">
                {trackPoints.length > 0 ? (
                    <svg viewBox={getTrackViewBox(trackPoints)}>
                        <polyline
                            points={trackPoints
                                .map((point) => `${point.x},${-point.y}`)
                                .join(" ")}
                            className="track-line"
                        />

                        <circle
                            cx={trackPoints[currentTrackIndex]?.x}
                            cy={-trackPoints[currentTrackIndex]?.y}
                            r="180"
                            className="car-marker"
                        />
                    </svg>
                ) : (
                    <p>
                        Select a driver to load track position data.
                    </p>
                )}
            </div>
        </div>
    )
}

export default TrackMap