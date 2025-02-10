//context
import { createContext, useCallback, useState } from "react";

//links
import { LinkConfigurationContextType } from "./types";
import { useHandleLinksEvents } from "./useHandleLinksEvents";

//utils
// Create the context outside the component
export const LinkConfigurationContext = createContext(
  {} as LinkConfigurationContextType
);

const LinkConfigurationContextProvider = ({
  children,
}: React.PropsWithChildren) => {
  const [showConfigurationLinkScreen, setShowConfigurationLinkScreen] =
    useState<boolean>(false);

  const {
    linkToEdit,
    handleSetEditLink,

    configurationLinks,
    handleSetConfigurationLinks,

    //single link functions
    handleAddLink,
    handleDeleteLink,
    handleModifyLinkProperty,
    handleUpdateAllLinkData,
  } = useHandleLinksEvents();

  const handleShowConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(true);
  }, []);

  const handleCloseConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(false);
  }, []);

  return (
    <LinkConfigurationContext.Provider
      value={{
        showConfigurationLinkScreen,
        handleShowConfigurationLinkScreen,
        handleCloseConfigurationLinkScreen,

        linkToEdit,
        handleSetEditLink,

        configurationLinks,
        handleSetConfigurationLinks,
        handleAddLink,
        handleDeleteLink,
        handleModifyLinkProperty,
        handleUpdateAllLinkData,
      }}
    >
      {children}
    </LinkConfigurationContext.Provider>
  );
};

export default LinkConfigurationContextProvider;
