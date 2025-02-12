const OnlyFansIcon = (JSXElementProps: JSX.IntrinsicElements["svg"]) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      {...JSXElementProps}
    >
      <rect
        width={400}
        height={400}
        rx={50}
        style={{
          fill: "#00aeef",
        }}
      />
      <path
        d="M153.12 112.5a93.75 93.75 0 1 0 93.75 93.75 93.78 93.78 0 0 0-93.75-93.75Zm0 121.88a28.13 28.13 0 1 1 28.13-28.13 28.09 28.09 0 0 1-28.13 28.13Z"
        style={{
          opacity: 0.8,
          fill: "#fff",
        }}
      />
      <path
        d="M258.5 182.81c23.82 6.85 51.94 0 51.94 0-8.16 35.63-34 57.94-71.35 60.66a93.55 93.55 0 0 1-86 56.53l28.13-89.39c28.91-91.89 43.73-98.11 112.3-98.11h47.08c-7.85 34.69-34.99 61.19-82.1 70.31Z"
        style={{
          fill: "#fff",
        }}
      />
    </svg>
  );
};

export default OnlyFansIcon;
