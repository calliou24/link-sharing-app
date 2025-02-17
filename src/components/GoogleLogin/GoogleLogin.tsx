//components
import { GoogleLogin } from "@react-oauth/google";

//hooks
import useHandleLogin from "./useHandleLogin";

const Login = () => {
  const { handleGoogleLogin } = useHandleLogin();
  return (
    <div className="fixed w-screen h-screen bg-white z-200 top-0 left-0 flex justify-center items-center">
      <GoogleLogin onSuccess={handleGoogleLogin} useOneTap={false} />
    </div>
  );
};

export default Login;
