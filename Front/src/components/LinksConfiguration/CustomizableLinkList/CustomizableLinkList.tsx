import { useContext } from "react";

//types
import { Link } from "../../../types/link";

//components
import { Reorder } from "motion/react";
import CustomizableLink from "./CustomizableLink/CustomizableLink";

//context
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext";

const CustomizableLinkList = () => {
  const { configurationLinks, handleSetConfigurationLinks } = useContext(
    LinkConfigurationContext
  );

  return (
    <Reorder.Group
      axis="y"
      as="ul"
      values={configurationLinks}
      onReorder={handleSetConfigurationLinks}
      className="grid gap-4 py-2 px-10"
    >
      {configurationLinks.map((link: Link, index: number) => (
        <Reorder.Item value={link} key={link?.id}>
          <CustomizableLink listNumber={index + 1} link={link} />
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};

export default CustomizableLinkList;
