import { createPortal } from "react-dom";

export default function Modal({ children }: { children: React.ReactNode }) {
  return createPortal(
    <section className="fixed w-screen h-screen  top-0 left-0 z-500 flex items-center justify-center">
      <div className="absolute w-full h-full bg-neutral-400 opacity-10 " />
      {children}
    </section>,
    document.body
  );
}
