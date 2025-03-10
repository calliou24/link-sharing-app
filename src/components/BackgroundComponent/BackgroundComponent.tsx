//constants
import { backgroundImages } from "../../constants/images";
import { NONE_KEY } from "../../constants/common";

//zustand
import { useUserStore } from "../../store/useUserStore";

export default function BackgroundComponent() {
  const { user } = useUserStore();

  const backgroundPreset = backgroundImages.find(
    (image) => image.tag === user.backgroundImage
  );

  const backgroundClassName = `${
    user.backgroundEffect === "blur" && "blur-xl"
  } fixed top-0 left-0 w-full h-full scale-110`;

  if (backgroundPreset)
    return (
      <div
        className={backgroundClassName}
        style={{
          backgroundImage: `url(${backgroundPreset.image})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        {user.backgroundEffect === "blur" && (
          <div className="absolute w-full h-full top-0 left-0 bg-white/30 " />
        )}
      </div>
    );

  if (user.backgroundImage != NONE_KEY)
    return (
      <div className={backgroundClassName}>
        <img
          src={user.backgroundImage}
          className="w-full h-full object-cover"
        />
      </div>
    );

  //background color
  return (
    <div
      className={backgroundClassName}
      style={{ background: user.backgroundColor }}
    />
  );
}
