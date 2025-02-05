import { useMemo } from "react";
import { NavLink, useLocation, useParams } from "react-router";

//logo?
import Logo from "../Logo/Logo";

//routes
import { RoutesEnum } from "../../types/routes";

//icons
import LinksIcon from "../../assets/component-icons/LinkIcon";
import UserProfileIcon from "../../assets/component-icons/ProfileCircle";

const handleGetCurrentIconByRoute = (route: RoutesEnum): any => {
  switch (route) {
    case RoutesEnum.LINKS:
      return LinksIcon;
    case RoutesEnum.USER_CONFIG:
      return UserProfileIcon;
    default:
      return LinksIcon;
  }
};

type CurrentRouteType = RoutesEnum | string;

const handleGetCurrentRouteStyles = (
  route: RoutesEnum,
  currentRoute: CurrentRouteType
): string => {
  console.log(currentRoute, route);
  return currentRoute === route
    ? "underline underline-offset-5 text-purple-500"
    : "text-neutral-400";
};

const NavButton = ({
  route,
  text,
  currentRoute,
}: {
  route: RoutesEnum;
  text: string;
  currentRoute: CurrentRouteType;
}) => {
  const NavIcon = useMemo(() => handleGetCurrentIconByRoute(route), [route]);

  return (
    <NavLink
      to={"/" + route}
      className={`
             flex items-center gap-1
             ${handleGetCurrentRouteStyles(route, currentRoute)} 
             p-2 cursor-pointer rounded font-semibold hover:bg-purple-50 hover:text-purple-800 
        `}
    >
      <NavIcon className="w-5 h-5" />
      {text}
    </NavLink>
  );
};

const Navbar = () => {
  const location = useLocation();

  const currentRoute: CurrentRouteType = useMemo(() => {
    return location.pathname ?? RoutesEnum.ROOT;
  }, [location.pathname]);

  return (
    <nav
      className="bg-white flex justify-between items-center p-2 px-6 rounded-xl col-span-2 min-h-16 max-h-16"
      style={{ height: "10vh" }}
    >
      <Logo className="w-40 h-40" />
      {/* Routes */}
      <div className="flex gap-6 ">
        {/* <NavButton route={RoutesEnum.ROOT} text="Home" currentRoute={currentRoute}/> */}
        <NavButton
          route={RoutesEnum.LINKS}
          text="Links"
          currentRoute={currentRoute}
        />
        <NavButton
          route={RoutesEnum.USER_CONFIG}
          text="Profile Details"
          currentRoute={currentRoute}
        />
      </div>
      {/* Live preview */}
      <button className=" text-purple-500 border-1 w-30 rounded py-2 font-semibold cursor-pointer ">
        Preview
      </button>
    </nav>
  );
};

export default Navbar;
