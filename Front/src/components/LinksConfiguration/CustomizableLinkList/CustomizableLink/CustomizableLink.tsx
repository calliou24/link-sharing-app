//Types
import { Link } from "../../../../types/link";
import LinkTypeSelector from "./LinkTypeSelector";

//icons
import DraggableHandleFloating from "./DraggableHandleFloating";

//styles
import styles from "./customizable-link.module.css";
import { useContext } from "react";
import { LinkConfigurationContext } from "../../../../context/LinkConfigurationContext";

//context
type CustomizableLinkProps = {
  link: Link;
  listNumber: number;
};

const CustomizableLink = ({ link, listNumber }: CustomizableLinkProps) => {
  const { handleDeleteLink, handleModifyLinkProperty } = useContext(
    LinkConfigurationContext
  );

  return (
    <div
      className={`${styles?.["customizable-link"]} flex flex-col gap-3 relative w-full bg-neutral-50 rounded p-4`}
    >
      <header className="flex justify-between items-center">
        <p className="font-semibold text-gray-700 flex items-center">
          Link #{listNumber}
        </p>
        <button
          onClick={() => handleDeleteLink(link.id)}
          className="font-semibold text-gray-500 cursor-pointer hover:underline"
        >
          Remove
        </button>
      </header>
      <form onSubmit={(e) => e.preventDefault()} className="grid gap-1">
        <div className="flex w-full relative gap-1">
          <LinkTypeSelector link={link} />

          <div className="w-full grid gap-4">
            <input
              value={link.url}
              className="bg-white w-full border-1 border-violet-100 rounded-md px-2 h-10 "
              onChange={(e) =>
                handleModifyLinkProperty("url", e.target.value, link.id)
              }
              placeholder="Url"
            />
            <input
              value={link.title}
              className="bg-white w-full border-1 border-violet-100 rounded-md px-2 h-10"
              onChange={(e) =>
                handleModifyLinkProperty("title", e.target.value, link.id)
              }
              placeholder="Title"
            />
          </div>
        </div>
      </form>
      <DraggableHandleFloating />
    </div>
  );
};

export default CustomizableLink;
