import { useCallback } from "react";

//components
import { GoogleLogin } from "@react-oauth/google";
// import { useAuth } from './AuthContext';

//types
import { CredentialResponse } from "@react-oauth/google";
import { api_login } from "../../api/api_login";

const Login = () => {
  const handleGoogleLogin = useCallback(
    async (credentialResponse: CredentialResponse) => {
      const loginRequest = await api_login({
        credential: credentialResponse.credential ?? "",
      });

      if (loginRequest.success) {
        window.location.reload();
      }
    },
    []
  );

  return (
    <div className="fixed w-screen h-screen bg-white z-200 top-0 left-0 flex justify-center items-center">
      <GoogleLogin onSuccess={handleGoogleLogin} useOneTap={false} />
    </div>
  );
};

export default Login;
