import { createContext } from "react";
import useHandleConfigurationLinkScreen from "./useHandleConfigurationLinkScreen";
import useHandleConfigurationUserScreen from "./useHandleConfigurationUserScreen";

type ScreenStateContextType = {
  showConfigurationLinkScreen: boolean;
  handleShowConfigurationLinkScreen: () => void;
  handleCloseConfigurationLinkScreen: () => void;

  showConfigurationUserScreen: boolean;
  handleShowConfigurationUserScreen: () => void;
  handleCloseConfigurationUserScreen: () => void;
};

export const ScreenStateContext = createContext<ScreenStateContextType>(
  {} as ScreenStateContextType
);

const ScreenStateContextProvider = ({ children }: React.PropsWithChildren) => {
  const {
    showConfigurationLinkScreen,
    handleShowConfigurationLinkScreen,
    handleCloseConfigurationLinkScreen,
  } = useHandleConfigurationLinkScreen();
  const {
    showConfigurationUserScreen,
    handleShowConfigurationUserScreen,
    handleCloseConfigurationUserScreen,
  } = useHandleConfigurationUserScreen();

  return (
    <ScreenStateContext.Provider
      value={{
        showConfigurationLinkScreen,
        handleShowConfigurationLinkScreen,
        handleCloseConfigurationLinkScreen,

        showConfigurationUserScreen,
        handleShowConfigurationUserScreen,
        handleCloseConfigurationUserScreen,
      }}
    >
      {children}
    </ScreenStateContext.Provider>
  );
};

export default ScreenStateContextProvider;
