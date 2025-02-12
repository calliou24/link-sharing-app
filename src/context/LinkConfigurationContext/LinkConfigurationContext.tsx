//context
import { createContext } from "react";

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

  return (
    <LinkConfigurationContext.Provider
      value={{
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
