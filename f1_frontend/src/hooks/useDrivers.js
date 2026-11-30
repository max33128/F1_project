import {getTeamColor} from "../utils/sessionUtils"

function useDrivers(drivers) {
    function getDriverByNumber(driverNumber) {
        return drivers.find(
            (driver) => driver.driver_number === Number(driverNumber)
        )
    }

    function getDriverTeamColor(driverNumber) {
        const driver = getDriverByNumber(driverNumber)

        return getTeamColor(driver?.team_name)
    }

    return {
        getDriverByNumber,
        getDriverTeamColor
    }
}

export default useDrivers