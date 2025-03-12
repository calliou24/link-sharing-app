import { useParams } from "react-router";
import { useUserStore } from "../../store/useUserStore";

import BackgroundComponent from "../BackgroundComponent/BackgroundComponent";
import UserData from "./UserData";
// import PublishedLinkList from "./PublishedLinkList";
import PageNotFound from "../404/404Page";

export default function PublishedProfile() {
  const params = useParams();
  const userName = params.userName;

  if (!userName) {
    return <PageNotFound />;
  }

  const { handleFetchUserDataByUserName, user, alreadyLoadedUser } =
    useUserStore();
  handleFetchUserDataByUserName(userName);

  if (alreadyLoadedUser && !user.id) {
    return <PageNotFound />;
  }

  return (
    <section className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen">
      <BackgroundComponent />
      <UserData />
      {/* {user.id && <PublishedLinkList />} */}
    </section>
  );
}
