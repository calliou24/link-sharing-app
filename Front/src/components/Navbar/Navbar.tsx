import { NavLink, Outlet, useParams } from "react-router";
import Logo from "../Logo/Logo";
import { useMemo } from "react";
import { RoutesEnum } from "../../types/routes";

type CurrentRouteType = RoutesEnum | string;

const handleGetCurrentRouteStyles = (
    route: RoutesEnum,
    currentRoute: CurrentRouteType
): string =>
    currentRoute === route ? "bg-purple-300 text-purple-500" : "text-neutral-400";

const NavButton = ({
    route,
    text,
    currentRoute,
}: {
    route: RoutesEnum;
    text: string;
    currentRoute: CurrentRouteType;
}) => {
    return (
        <NavLink
            to={'/' + route}
            className={`
            ${handleGetCurrentRouteStyles(route, currentRoute)} 
             p-2 cursor-pointer rounded font-semibold hover:bg-purple-200 hover:text-purple-500 
        `}
        >
            {text}
        </NavLink>
    );
};

const Navbar = () => {
    let params = useParams();

    const currentRoute: CurrentRouteType = useMemo(() => {
        return params.path ?? RoutesEnum.ROOT;
    }, [params.path]);

    return (
        <nav className="bg-white flex justify-between items-center p-2 px-6 rounded-xl col-span-2 min-h-16 max-h-16" style={{ height: '10vh', }}>
            <Logo />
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
            <button className=" text-purple-500 border-1 w-30 rounded py-2 font-semibold cursor-pointer ">Preview</button>
        </nav>
    );
};

export default Navbar;
