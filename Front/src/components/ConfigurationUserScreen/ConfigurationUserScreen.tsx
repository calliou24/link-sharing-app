import { createPortal } from "react-dom";

const ConfigurationUserScreen = () => {
  return createPortal(
    <div className="fixed w-screen h-screen bg-white top-0 left-0 overflow-auto z-100"></div>,
    document.body
  );
};
export default ConfigurationUserScreen;
