import { backgroundEffects } from "../../../constants/images";

type BackgroundEffectsPropTypes = {
  backgroundEffect: string;
  handleSelectEffect: (effect: string) => void;
};

export default function BackgroundEffects({
  backgroundEffect,
  handleSelectEffect,
}: BackgroundEffectsPropTypes) {
  return (
    <ul className="grid grid-cols-2 gap-5 w-full">
      {backgroundEffects.map((effect, index) => {
        return (
          <li
            key={"effect_" + effect + "_" + index}
            className="flex justify-between border border-neutral-300 p-4 rounded cursor-pointer"
            onClick={() => handleSelectEffect(effect.name)}
          >
            <p className="text-[#0e141b] text-sm font-medium leading-normal">
              {effect.label}
            </p>
            <input
              type="radio"
              className="cursor-pointer h-5 w-5 border-2 border-[#d0dbe7] bg-transparent text-transparent checked:border-[#1980e6] focus:outline-none focus:ring-0 focus:ring-offset-0 checked:focus:border-[#1980e6]"
              name={effect.name}
              checked={backgroundEffect === effect.name}
            />
          </li>
        );
      })}
    </ul>
  );
}
