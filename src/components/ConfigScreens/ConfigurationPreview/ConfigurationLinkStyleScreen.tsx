//components
import { useState } from "react";

//api
import { api_publishUser } from "../../../api/api_users";

//icon
import CloseIcon from "../../../assets/component-icons/CloseIcon";

//styles
import { purpleGradientButton } from "../../../constants/styles";

//zustand
import { useScreensStateStore } from "../../../store/useScreensStateStore";
import { useUserStore } from "../../../store/useUserStore";

//components
import InputWithLabel from "../../GenericComponents/InputWithLabel";
import Modal from "../../GenericComponents/Modal";
import toast from "react-hot-toast";
import Loader from "../../Loader/Loader";

export default function ConfigurationPreview() {
  const { user } = useUserStore();
  const { handleCloseScreen } = useScreensStateStore();

  const [userName, setUserName] = useState(user.userName);
  const [loading, setLoading] = useState(false);

  const handlePublishUser = async () => {
    if (loading) return;

    setLoading(true);
    if (!userName) {
      toast.error("Please enter a username");
      return setLoading(false);
    }

    if (userName === user.userName) {
      window.open(window.location.href + userName, "_blank");
      return setLoading(false);
    }

    const publisUserRequest = await api_publishUser({
      userId: user.id,
      userName,
    });

    if ("success" in publisUserRequest) {
      toast.error(publisUserRequest.message);
      return setLoading(false);
    }

    window.open(window.location.href + userName, "_blank");
    setLoading(false);
  };

  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
        />

        <h2 className="text-center text-3xl font-bold">Choose an username</h2>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col items-center gap-5 w-full "
        >
          <InputWithLabel
            label="Username"
            containerProps={{
              className: "w-full",
            }}
            inputProps={{
              value: userName,
              onChange: (e) => {
                setUserName(e.target.value);
              },
            }}
          />
          <button
            className={`${purpleGradientButton} px-2 flex items-center justify-center w-full rounded-full h-10 cursor-pointer`}
            onClick={handlePublishUser}
          >
            {loading ? <Loader /> : "Preview"}
          </button>
        </form>
      </article>
    </Modal>
  );
}
