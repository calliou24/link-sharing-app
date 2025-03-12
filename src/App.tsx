//routes
import { Route, Routes } from "react-router";

//components
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
// import PublishedProfile from "./components/PublishedProfile/PublishedProfile";
import PageNotFound from "./components/404/404Page";

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<ProtectedRoute />} />
        {/* <Route path="/:userName" element={<PublishedProfile />} /> */}
        <Route path="/:userName" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
