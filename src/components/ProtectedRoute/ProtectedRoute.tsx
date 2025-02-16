//hooks
import useHandleAuthenthicateUser from "../../hooks/useHandleAuthenthicateUser";

//components
import ConfigurationLayout from "../ConfigurationLayout/ConfigurationLayout";
import Login from "../GoogleLogin/GoogleLogin";

const ProtectedRoute = () => {
  const isAutenticated = useHandleAuthenthicateUser();
  return isAutenticated ? <ConfigurationLayout /> : <Login />;
};

export default ProtectedRoute;
