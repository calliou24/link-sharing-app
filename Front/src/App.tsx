
//routes
import { Route, Routes } from "react-router"

//components
import LinksConfiguration from "./components/LinksConfiguration/LinksConfiguration"
import ConfigurationLayout from "./components/ConfigurationLayout/ConfigurationLayout"

function App() {

  return (
    <>
      <Routes>
        <Route path={'config'} element={<ConfigurationLayout />} >
          <Route path={'links'} element={<LinksConfiguration />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
