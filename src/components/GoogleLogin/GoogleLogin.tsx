import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useCallback } from "react";
// import { useAuth } from './AuthContext';

//types
import { CredentialResponse } from "@react-oauth/google";

const Login = () => {
  const handleGoogleLogin = useCallback(
    (credentialResponse: CredentialResponse) => {
      const decodeUserData = jwtDecode(credentialResponse.credential ?? "");
      console.log(decodeUserData, credentialResponse);
    },
    []
  );

  const handleFailure = useCallback((error: any) => {
    console.log(error);
  }, []);

  return (
    <div className="fixed w-screen h-screen bg-white z-200 top-0 left-0 flex justify-center items-center">
      <GoogleLogin onSuccess={handleGoogleLogin} useOneTap={false} />
    </div>
  );
};

export default Login;
