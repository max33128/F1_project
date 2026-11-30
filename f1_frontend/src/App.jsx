import {BrowserRouter, Routes, Route} from "react-router-dom"

import Navbar from "./components/layout/Navbar"

import TeamProfile from "./pages/TeamProfile"
import Home from "./pages/Home"
import AroundPaddock from "./pages/AroundPaddock"
import Standings from "./pages/Standings"
import ConstructorStandings from "./pages/ConstructorStandings"
import DriverComparison from "./pages/DriverComparison"
import DriverProfile from "./pages/DriverProfile"
import Sessions from "./pages/Sessions"
import SessionDetails from "./pages/SessionDetails"


import "./styles/global.css"
import "./styles/navbar.css"
import "./styles/home.css"
import "./styles/paddock.css"
import "./styles/standings.css"
import "./styles/comparison.css"
import "./styles/driverProfile.css"
import "./styles/teamProfile.css"
import "./styles/sessions.css"


function App() {
    return (
        <BrowserRouter>
            <Navbar/>

            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/paddock" element={<AroundPaddock/>}/>
                <Route path="/standings" element={<Standings/>}/>
                <Route path="/constructors" element={<ConstructorStandings/>}/>
                <Route path="/comparisons" element={<DriverComparison/>}/>
                <Route path="/drivers/:driverId" element={<DriverProfile/>}/>
                <Route path="/paddock/teams/:teamId" element={<TeamProfile/>}/>
                <Route
                    path="/sessions"
                    element={<Sessions/>}
                />
                <Route
                    path="/sessions/:sessionKey"
                    element={<SessionDetails/>}
                />
            </Routes>
        </BrowserRouter>
    )
}

export default App