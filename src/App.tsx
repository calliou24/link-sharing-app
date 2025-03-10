//routes
import { Route, Routes } from "react-router";

//components
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import PublishedProfile from "./components/PublishedProfile/PublishedProfile";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<ProtectedRoute />} />
        <Route path="/:userName" element={<PublishedProfile />} />
      </Routes>
    </>
  );
}

export default App;
