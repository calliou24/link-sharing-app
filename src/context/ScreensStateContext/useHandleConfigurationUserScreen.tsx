import { useCallback, useState } from "react";

const useHandleConfigurationUserScreen = () => {
  const [showConfigurationUserScreen, setShowConfigurationUserScreen] =
    useState<boolean>(false);

  const handleShowConfigurationUserScreen = useCallback(() => {
    setShowConfigurationUserScreen(true);
  }, []);

  const handleCloseConfigurationUserScreen = useCallback(() => {
    setShowConfigurationUserScreen(false);
  }, []);

  return {
    showConfigurationUserScreen,
    handleShowConfigurationUserScreen,
    handleCloseConfigurationUserScreen,
  };
};

export default useHandleConfigurationUserScreen;
