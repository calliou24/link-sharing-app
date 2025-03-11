import { purpleGradientButton } from "../../constants/styles";

import RightArrowIcon from "../../assets/generic/right-arrow.svg";

export default function PageNotFound() {
  return (
    <section className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen">
      <b className="text-6xl font-bold">😭</b>
      <h1 className="text-4xl font-bold">User Not Found </h1>
      <p className="text-neutral-500 w-10/12 max-w-md text-center">
        We couldn't find the user you're looking for. The link might be broken,
        or the user may have been removed.
      </p>
      <button
        className={`${purpleGradientButton} flex items-center gap-2 text-white font-bold py-2 px-4 rounded cursor-pointer mt-10`}
        onClick={() => {
          window.location.href = "/";
        }}
      >
        <svg
          viewBox="0 0 448 512"
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          fill="currentColor"
          strokeWidth={0.5}
        >
          <path d="M447.1 256C447.1 273.7 433.7 288 416 288H109.3l105.4 105.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L109.3 224H416C433.7 224 447.1 238.3 447.1 256z" />
        </svg>
        Go back to home
      </button>

      <p className="text-neutral-500 w-10/12 max-w-md text-center mt-10 fixed bottom-10">
        Need help? <a className="text-purple-500 underline">Contact Support</a>
      </p>
    </section>
  );
}
