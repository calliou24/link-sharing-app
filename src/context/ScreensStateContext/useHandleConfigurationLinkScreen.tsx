import { useCallback, useState } from "react";

const useHandleConfigurationLinkScreen = () => {
  const [showConfigurationLinkScreen, setShowConfigurationLinkScreen] =
    useState<boolean>(false);

  const handleShowConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(true);
  }, []);

  const handleCloseConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(false);
  }, []);

  return {
    showConfigurationLinkScreen,
    handleShowConfigurationLinkScreen,
    handleCloseConfigurationLinkScreen,
  };
};
export default useHandleConfigurationLinkScreen;
