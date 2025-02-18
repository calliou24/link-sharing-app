import { useCallback, useState } from "react";
import { StepsEnum } from "../../types/configuration-link";

type UseHandleConfigurationScreenPropsType = {
  handleClose: () => void;
};

export const useHandleConfigurationScreen = ({
  handleClose,
}: UseHandleConfigurationScreenPropsType) => {
  const [step, setStep] = useState<StepsEnum>(StepsEnum.SETUP_LINK_SCREEN);

  const handleChangeStep = useCallback((newStep: StepsEnum) => {
    setStep(newStep);
  }, []);

  const handleGoBack = useCallback(() => {
    switch (step) {
      case StepsEnum.SETUP_LINK_SCREEN:
        handleClose();
        break;
      case StepsEnum.ICON_TYPE_SCREEN:
        handleChangeStep(StepsEnum.SETUP_LINK_SCREEN);
        break;
      case StepsEnum.LINK_CONFIGURATION_PREVIEW:
        handleChangeStep(StepsEnum.ICON_TYPE_SCREEN);
        break;
      default:
        break;
    }
  }, [step]);

  return {
    step,
    handleChangeStep,
    handleGoBack,
  };
};
