//types

//components
import LinkDataList from "./LinkDataList/LinkDataList";

//context

const LivePreview = () => {
  return (
    <article className="flex flex-col justify-center gap-4 w-full relative z-100">
      <LinkDataList />
    </article>
  );
};

export default LivePreview;
