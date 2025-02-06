//routes
import { Route, Routes } from "react-router";

//components
import ConfigurationLayout from "./components/ConfigurationLayout/ConfigurationLayout";

function App() {
  return (
    <>
      <Routes>
        <Route path={"config"} element={<ConfigurationLayout />} />
      </Routes>
    </>
  );
}

export default App;
