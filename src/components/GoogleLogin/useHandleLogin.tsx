import { useCallback } from "react";

//api
import { api_login } from "../../api/api_login";

//types
import { CredentialResponse } from "@react-oauth/google";

//cookies
import Cookies from "universal-cookie";

const useHandleLogin = () => {
  const handleGoogleLogin = useCallback(
    async (credentialResponse: CredentialResponse) => {
      const loginRequest = await api_login({
        credential: credentialResponse.credential ?? "",
      });

      if (!loginRequest.success || !loginRequest.userId) return;

      const cookies = new Cookies();

      cookies.set("userId", loginRequest.userId);
      window.location.reload();
    },
    []
  );

  return {
    handleGoogleLogin,
  };
};

export default useHandleLogin;
