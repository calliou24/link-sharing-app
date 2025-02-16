//routes
import { Route, Routes } from "react-router";

//components
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<ProtectedRoute />} />
        <Route path={"/config"} element={<ProtectedRoute />} />
      </Routes>
    </>
  );
}

export default App;
