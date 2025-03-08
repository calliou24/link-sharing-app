import bgImage1 from "../assets/background-images/bg-image-1.png";
import bgImage2 from "../assets/background-images/bg-image-2.png";
import bgImage3 from "../assets/background-images/bg-image-3.png";
import bgImage4 from "../assets/background-images/bg-image-4.png";
import bgImage5 from "../assets/background-images/bg-image-5.png";
import bgImage6 from "../assets/background-images/bg-image-6.png";

export const IMAGE_CITY_KEY = "city";
export const IMAGE_FALLS_KEY = "fall";
export const IMAGE_WINTER_KEY = "winter";
export const IMAGE_DESERT_KEY = "desert";
export const IMAGE_SPRING_KEY = "spring";
export const IMAGE_BEACH_KEY = "beach";

export const backgroundImages = [
  {
    tag: IMAGE_CITY_KEY,
    image: bgImage1,
  },

  {
    tag: IMAGE_FALLS_KEY,
    image: bgImage2,
  },
  {
    tag: IMAGE_WINTER_KEY,
    image: bgImage3,
  },
  {
    tag: IMAGE_DESERT_KEY,
    image: bgImage4,
  },
  {
    tag: IMAGE_SPRING_KEY,
    image: bgImage5,
  },
  {
    tag: IMAGE_BEACH_KEY,
    image: bgImage6,
  },
];
export const backgroundEffects = [
  {
    label: "None",
    name: "none",
  },
  {
    label: "Blur",
    name: "blur",
  },
];
