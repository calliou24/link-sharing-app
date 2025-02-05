import { useMemo } from "react";
import { createPortal } from "react-dom";
import { socialMediaColors, socialMediaIcons } from "../../constants/social-media";
import { LinkType } from "../../types/link";

const Overlay = () => {
    return (
        <div className="fixed inset-0 bg-black opacity-25 backdrop-blur-sm" />
    );
};

const LinkTypeSelectorModal = () => {

    const socialMediaTypesList = useMemo(() => {
        return Object.keys(socialMediaIcons)
    }, [])

    return createPortal(
        <div className="fixed w-screen h-screen flex items-center justify-center top-0 left-0">
            <Overlay />
            <div className=" bg-white rounded-xl p-4 m-auto absolute w-10/12 " style={{ maxWidth: 300, height: 600 }} >
                <ul className="grid gap-4 w-full overflow-y-auto" style={{ height: 'calc(100% - 0.4rem)', }}>
                    {socialMediaTypesList.map((type: string, index: number) => (
                        <li
                            key={index}
                            style={{
                                background: socialMediaColors?.[type as LinkType],
                                width: '100%',
                                height: '100%',
                                minWidth: 100,
                            }}
                            className="flex flex-col items-center justify-center gap-4 rounded-md p-2 cursor-pointer "
                        >
                            <img className=" h-12 w-12" src={socialMediaIcons?.[type]} alt="social media" />
                            {/* <p className="text-white text-2xl font-semibold lowercase">{type}</p> */}
                        </li>
                    ))}
                </ul>
            </div>
        </div>,
        document.body

    );
}

export default LinkTypeSelectorModal;
