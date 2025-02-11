//components
import ConfigurationUserScreen from "../../ConfigurationUserScreen/ConfigurationUserScreen";
import SkeletonLoader from "../../SkeletonLoader/SkeletonLoader";

const UserDataConfiguration = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      {/* <ConfigurationUserScreen /> */}
      <SkeletonLoader className="w-28 h-28 rounded-full " />
      <h1 className="text-center text-5xl font-bold">Juanito </h1>
      <p className="text-neutral-600">juanito@mail.com</p>
      <p className="text-neutral-600">
        See all my links, and visit my profiles
      </p>
    </div>
  );
};

export default UserDataConfiguration;
