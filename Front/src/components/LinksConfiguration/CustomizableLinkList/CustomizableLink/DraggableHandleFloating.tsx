//styles
import styles from "./customizable-link.module.css";

//context
import DraggableHandleIcon from "../../../../assets/generic/drag-handle.svg";

const DraggableHandleFloating = () => {
  return (
    <div
      className={`top-0 h-full bg-neutral-50 cursor-grab flex items-center justify-center absolute w-6  m-auto left-[-20px] rounded-tl-3xl rounded-bl-3xl ${styles?.["draggable-handler"]}`}
    >
      <img
        src={DraggableHandleIcon}
        alt="drag-handle"
        className=" pointer-events-none rotate-90 h-full"
      />
    </div>
  );
};

export default DraggableHandleFloating;
