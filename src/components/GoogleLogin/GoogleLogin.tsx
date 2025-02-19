//components
import { GoogleLogin } from "@react-oauth/google";

//hooks
import useHandleLogin from "./useHandleLogin";

const Login = () => {
  const { handleGoogleLogin } = useHandleLogin();
  return (
    <div className="fixed w-screen h-screen bg-white z-200 top-0 left-0 flex flex-col justify-center items-center gap-7">
      <header className="flex flex-col items-center justify-center gap-2 w-10/12 max-w-md">
        <h1 className="text-3xl font-bold text-center relative">
          Welcome to LinkShare
        </h1>
        <p className="text-center text-neutral-500">
          Login and start sharing with the 🌍world!
        </p>
      </header>
      <GoogleLogin onSuccess={handleGoogleLogin} useOneTap={true} />
    </div>
  );
};

export default Login;
