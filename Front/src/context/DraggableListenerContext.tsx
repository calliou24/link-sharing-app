import { createContext, useCallback, useState } from "react";

export type draggableListener = {
  dragListener: boolean;
  hanndleToogleDragListeners: (links: any) => void;
};

const defaultValues: draggableListener = {
  dragListener: false,
  hanndleToogleDragListeners: () => {},
};

// Create the context outside the component
export const DraggabbleListenerContext =
  createContext<draggableListener>(defaultValues);

const DraggabbleListenerProvider = ({ children }: React.PropsWithChildren) => {
  const [dragListener, setDragListener] = useState<boolean>(false);

  const hanndleToogleDragListeners = useCallback(() => {
    setDragListener(!dragListener);
  }, [dragListener]);

  return (
    <DraggabbleListenerContext.Provider
      value={{
        dragListener,
        hanndleToogleDragListeners,
      }}
    >
      {children}
    </DraggabbleListenerContext.Provider>
  );
};

export default DraggabbleListenerProvider;
