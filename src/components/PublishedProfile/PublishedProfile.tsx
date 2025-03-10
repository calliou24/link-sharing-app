import { useParams } from "react-router";
import { useUserStore } from "../../store/useUserStore";

import BackgroundComponent from "../BackgroundComponent/BackgroundComponent";
import UserData from "./UserData";
import PublishedLinkList from "./PublishedLinkList";

export default function PublishedProfile() {
  const params = useParams();
  const userName = params.userName;
  const { handleFetchUserDataByUserName, user } = useUserStore();

  if (!userName) {
    return <></>;
  }

  handleFetchUserDataByUserName(userName);

  return (
    <section className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen">
      <BackgroundComponent />
      <UserData />
      {user.id && <PublishedLinkList />}
    </section>
  );
}
