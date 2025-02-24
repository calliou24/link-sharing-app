//react

//context

//components
import FloatingMenu from "../FloatingMenu/FloatingMenu";
import LivePreview from "../LivePreview/LivePreview";
import UserDataConfiguration from "../LivePreview/UserDataConfiguration/UserDataConfiguration";
import ConfigScreensContainer from "../ConfigScreens/ConfigScreensContainer";

const ConfigurationLayout = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen">
      {/* <div
        className={`${
          user.backgroundEffect === "blur" && "blur-xl"
        } fixed top-0 left-0 w-full h-full`}
        style={{
          backgroundImage: `url(${bgb})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          transform: "scale(1.1)",
        }}
      /> */}
      <ConfigScreensContainer />
      <UserDataConfiguration />
      <LivePreview />
      <FloatingMenu />
    </section>
  );
};

export default ConfigurationLayout;
